#!/usr/bin/env python3
"""Daily foreign exchange rates from Nepal Rastra Bank (official API, forex v1).

Stores every published day under fx/nrb/YYYY-MM.json and the newest day in fx/nrb/latest.json.
Rates are kept exactly as NRB publishes them (per currency unit, buying and selling, NPR).
Standard library only. Usage: python3 nrb_fx.py [--from YYYY-MM-DD]
API documentation: https://www.nrb.org.np/api-docs-v1
"""
import json, os, sys, time, urllib.request
from datetime import datetime, timedelta, timezone

API = "https://www.nrb.org.np/api/forex/v1/rates?from={f}&to={t}&per_page=100&page={p}"
NPT = timezone(timedelta(hours=5, minutes=45))
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "fx", "nrb")
SOURCE = {"name": "Nepal Rastra Bank, foreign exchange rates (API forex v1)",
          "url": "https://www.nrb.org.np/forex/", "api": "https://www.nrb.org.np/api-docs-v1"}


def get(url, tries=4):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "msp-nepal-costing/1.0 (+https://msp-nepal.github.io)"})
            with urllib.request.urlopen(req, timeout=40) as r:
                return json.load(r)
        except Exception as e:  # network or JSON error: wait and retry
            if i == tries - 1:
                raise
            print("retry", i + 1, e, file=sys.stderr)
            time.sleep(15 * (i + 1))


def day_record(d):
    rates = {}
    for r in d.get("rates", []):
        c = r["currency"]
        num = lambda v: float(v) if v not in (None, "") else None  # NRB leaves some rates empty
        rates[c["iso3"]] = {"name": c["name"], "unit": int(c["unit"]),
                            "buy": num(r.get("buy")), "sell": num(r.get("sell"))}
    return {"date": d["date"], "published_on": d.get("published_on"), "modified_on": d.get("modified_on"), "rates": rates}


def load(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def save(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1, sort_keys=True)
        f.write("\n")
    os.replace(tmp, path)


def main():
    os.makedirs(OUT, exist_ok=True)
    today = datetime.now(NPT).date()
    latest = load(os.path.join(OUT, "latest.json"), {})
    if "--from" in sys.argv:
        start = datetime.strptime(sys.argv[sys.argv.index("--from") + 1], "%Y-%m-%d").date()
    elif latest.get("date"):
        start = datetime.strptime(latest["date"], "%Y-%m-%d").date() - timedelta(days=3)  # NRB sometimes revises
    else:
        start = today - timedelta(days=30)
    days, page = [], 1
    while True:
        j = get(API.format(f=start.isoformat(), t=today.isoformat(), p=page))
        if (j.get("status") or {}).get("code") != 200:
            sys.exit("NRB API error: " + json.dumps(j)[:300])
        days += j["data"]["payload"]
        pg = j.get("pagination") or {}
        if page >= int(pg.get("pages") or 1):
            break
        page += 1
    changed = 0
    newest = None
    for d in days:
        rec = day_record(d)
        if not (rec["rates"].get("USD") or {}).get("buy"):
            continue
        path = os.path.join(OUT, rec["date"][:7] + ".json")
        month = load(path, {"source": SOURCE, "days": {}})
        if month["days"].get(rec["date"]) != rec:
            month["days"][rec["date"]] = rec
            save(path, month)
            changed += 1
        if newest is None or rec["date"] > newest["date"]:
            newest = rec
    if newest and (not latest.get("date") or newest["date"] >= latest["date"]):
        out = {"source": SOURCE, "date": newest["date"], "published_on": newest["published_on"],
               "usd": newest["rates"]["USD"], "rates": newest["rates"]}
        if {k: v for k, v in latest.items() if k != "fetched_at"} != out:
            out["fetched_at"] = datetime.now(NPT).strftime("%Y-%m-%d %H:%M NPT")
            save(os.path.join(OUT, "latest.json"), out)
            changed += 1
    print(f"NRB days read {len(days)}, files changed {changed}, newest {newest and newest['date']}")


if __name__ == "__main__":
    main()
