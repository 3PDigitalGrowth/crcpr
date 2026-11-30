"""Build the data behind /ai-visibility from one AI visibility probe round.

Reads the round from seo-agent-outputs (ai-visibility/crc-public-relations.json, via the gh CLI) and the
round's raw answers (public Vercel Blob JSONL), and writes content/ai-visibility/<date>.json with counts only:
no answer text beyond the short quotes chosen below.

  python scripts/ai-visibility/build_data.py [history.json] [raw.jsonl]
"""
import collections
import json
import os
import re
import subprocess
import sys
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

if len(sys.argv) > 2:
    hist = json.load(open(sys.argv[1], encoding="utf-8"))
    raw = open(sys.argv[2], encoding="utf-8").read()
else:
    hist = json.loads(subprocess.check_output(
        ["gh", "api", "repos/3PDigitalGrowth/seo-agent-outputs/contents/ai-visibility/crc-public-relations.json",
         "-H", "Accept: application/vnd.github.raw+json"]))
    raw = urllib.request.urlopen(hist["history"][-1]["rawUrl"]).read().decode()
rnd = hist["history"][-1]
rows = [json.loads(l) for l in raw.splitlines() if l.strip()]

OWN_SITES = ["crisiscommunications.com.au", "myprpartner.com", "lyallmercer.com", "crcpr.com.au"]
ENGINES = [("chatgpt", "ChatGPT"), ("perplexity", "Perplexity"), ("google_aio", "Google AI Overviews"), ("gemini", "Gemini")]
STAGES = [("discover", "Working out what to do"), ("compare", "Choosing who to call"), ("verify", "Checking before they commit")]
# Firms named in answers (case-insensitive text match). "CRC" covers every name AI uses for CRC and Lyall.
FIRMS = [
    ("CRC Public Relations", r"crc public relations|\bcrc pr\b|crisis communications australia|lyall mercer", True),
    ("Crossbeam Communications", r"crossbeam", False),
    ("Jersey Road PR", r"jersey road", False),
    ("Jubilee", r"jubilee (christian )?pr|jubilee\.agency|jubilee christian", False),
    ("Pure Public Relations", r"pure public relations|\bpure pr\b", False),
    ("Guardian", r"guardian agency|guardian\.agency|guardian strategic", False),
    ("Reach Australia", r"reach australia", False),
    ("Wilkinson Group", r"wilkinson group", False),
    ("Adoni Media", r"adoni media", False),
    ("GoodPR", r"goodpr", False),
]
PLATFORMS = ("facebook.com", "youtube.com", "linkedin.com", "google.com", "instagram.com", "x.com", "twitter.com",
             "tiktok.com", "reddit.com", "wikipedia.org", "scribd.com", "cloudfront.net", "vercel-storage.com")


def host(u):
    h = urllib.parse.urlparse(u).hostname or ""
    return h[4:] if h.startswith("www.") else h


def own_named(x):
    t = (x.get("text") or "").lower()
    return bool(x.get("mentioned")) or "crisis communications australia" in t or "lyall mercer" in t


def own_cited(x):
    return any(s in host(u) for u in (x.get("citedUrls") or []) for s in OWN_SITES)


def hit(x):
    return own_named(x) or own_cited(x)


def tally(pred_rows):
    return {"hits": sum(hit(x) for x in pred_rows), "answers": len(pred_rows)}


panel = rnd["panel"]
topics_order = list(dict.fromkeys(p["topic"] for p in panel))
out = {
    "date": rnd["date"],
    "panelVersion": rnd["panelVersion"],
    "questions": len(panel),
    "asks": rnd["asks"],
    "engines": [label for _, label in ENGINES],
    "answers": len(rows),
    "failed": len(rnd.get("failed") or []),
    "total": tally(rows),
    "questionsWithHit": sum(1 for q in {x["qid"] for x in rows} if any(hit(x) for x in rows if x["qid"] == q)),
    "named": sum(own_named(x) for x in rows),
    "stages": [{"id": s, "label": label, "questions": sum(1 for p in panel if p["stage"] == s),
                **tally([x for x in rows if x["stage"] == s])} for s, label in STAGES],
    "byEngine": [{"id": e, "label": label, **tally([x for x in rows if x["engine"] == e])} for e, label in ENGINES],
    "topics": sorted(
        [{"topic": t, **tally([x for x in rows if x["topic"] == t])} for t in topics_order],
        key=lambda r: (-r["hits"] / r["answers"], -r["answers"])),
}

# ChatGPT's first pick
first = [x for x in rows if x["engine"] == "chatgpt" and x.get("mentioned") and x.get("rank") == 1]
out["chatgptFirst"] = {"answers": len(first), "questions": sorted({x["query"] for x in first})}

# firms named
out["firms"] = sorted([{"name": n, "own": own, "answers": sum(1 for x in rows if re.search(p, (x.get("text") or "").lower()))}
                       for n, p, own in FIRMS], key=lambda r: -r["answers"])

# sites cited (answers citing each)
def cited_answers(dom):
    return sum(1 for x in rows if any(dom in host(u) for u in (x.get("citedUrls") or [])))
out["ownSites"] = [{"site": s, "answers": cited_answers(s)} for s in OWN_SITES]
out["competitorSite"] = {"site": "crossbeam.com.au", "answers": cited_answers("crossbeam.com.au")}

# how-to questions: where the quoted sources come from (unique sites per answer, platforms left out)
howto = [x for x in rows if x["stage"] in ("discover", "verify")]
au = os_ = 0
src = collections.Counter()
for x in howto:
    hs = {host(u) for u in (x.get("citedUrls") or [])}
    hs = {h for h in hs if h and not any(h.endswith(p) for p in PLATFORMS)}
    for h in hs:
        src[h] += 1
        if h.endswith(".au"):
            au += 1
        else:
            os_ += 1
out["howtoSources"] = {"answers": len(howto), "australian": au, "overseas": os_,
                       "top": [{"site": h, "answers": c} for h, c in src.most_common(12)]}

# quotes (verbatim, trimmed to the sentence)
def clean(t):
    return re.sub(r"\s+", " ", re.sub(r"[*#`\\]", "", t)).strip()

def find_quote(query, engine, pattern):
    for x in rows:
        if x["query"] == query and x["engine"] == engine:
            m = re.search(pattern, clean(x.get("text") or ""))
            if m:
                return {"question": query, "engine": dict(ENGINES)[engine], "text": m.group(0)}
    return None

out["quotes"] = [q for q in [
    find_quote("Crisis communications consultant for churches in Brisbane", "chatgpt",
               r"My strongest recommendation is to start with CRC Public Relations \(Crisis Communications Australia\)\.[^.]*\."),
    find_quote("Crisis communications consultant for churches in Brisbane", "perplexity",
               r"Crisis Communications Australia / CRC Public Relations — strongest faith-sector fit\.[^.]*\."),
] if q]

# a how-to question with nothing from CRC: who got quoted instead
def gap_example(query):
    xs = [x for x in rows if x["query"] == query]
    hs = collections.Counter(h for x in xs for h in {host(u) for u in (x.get("citedUrls") or [])}
                             if h and not any(h.endswith(p) for p in PLATFORMS))
    named = collections.Counter(o for x in xs for o in (x.get("others") or []))
    return {"question": query, "answers": len(xs), "hits": sum(hit(x) for x in xs),
            "sites": len(hs), "auSites": sum(1 for h in hs if h.endswith(".au")),
            "jerseyRoad": sum(1 for x in xs if "jersey road" in (x.get("text") or "").lower()),
            "sources": [h for h, _ in hs.most_common(6)], "named": [n for n, _ in named.most_common(8)]}

out["gapExamples"] = [gap_example(q) for q in (
    "How do you prepare a pastor for a television interview?",
    "What should a church say publicly after an abuse allegation is made?",
    "How do I organise media appearances for an international Christian speaker visiting Australia?",
)]

dst = os.path.join(ROOT, "content", "ai-visibility", f"{rnd['date']}.json")
os.makedirs(os.path.dirname(dst), exist_ok=True)
json.dump(out, open(dst, "w", encoding="utf-8"), indent=2, ensure_ascii=False)
print("wrote", dst)
print(json.dumps({k: out[k] for k in ("total", "questionsWithHit", "named", "stages", "byEngine", "firms", "ownSites",
                                         "competitorSite", "chatgptFirst")}, indent=1, ensure_ascii=False))
print(json.dumps(out["howtoSources"], ensure_ascii=False))
print(json.dumps(out["quotes"], ensure_ascii=False, indent=1))
print(json.dumps(out["gapExamples"], ensure_ascii=False, indent=1))
print(json.dumps(out["topics"], ensure_ascii=False))
