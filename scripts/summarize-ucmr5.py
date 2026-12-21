"""Summarize EPA UCMR 5 analytical rows by the reported State field.

Usage: python scripts/summarize-ucmr5.py occurrence.zip > state-counts.json
"""
import argparse
import csv
import io
import json
import zipfile
from collections import defaultdict
from decimal import Decimal

def summarize(rows):
    systems = defaultdict(set)
    quantified = defaultdict(set)
    results = defaultdict(int)
    below = defaultdict(int)
    analytes = set()
    for row in rows:
        analyte = row["Contaminant"].strip()
        if analyte.lower() == "lithium":
            continue
        state, system = row["State"].strip(), row["PWSID"].strip()
        sign = row["AnalyticalResultsSign"].strip()
        if not (state and system and analyte):
            raise ValueError("Missing state, system ID or analyte")
        if row["Units"].strip() not in ("µg/L", "μg/L", "ug/L"):
            raise ValueError("Unexpected analytical units")
        if sign == "<":
            below[state] += 1
        elif sign == "=":
            value = Decimal(row["AnalyticalResultValue"])
            if not value.is_finite() or value < 0:
                raise ValueError("Invalid reported concentration")
            quantified[state].add(system)
        else:
            raise ValueError("Unexpected analytical result sign")
        analytes.add(analyte)
        systems[state].add(system)
        results[state] += 1
    if len(analytes) != 29:
        raise ValueError("Review analyte coverage before replacing the snapshot")
    return {
        state: {
            "systems": len(systems[state]),
            "systemsWithNumericResults": len(quantified[state]),
            "results": results[state],
            "belowReportingLimit": below[state],
        }
        for state in sorted(systems)
    }

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive")
    args = parser.parse_args()
    with zipfile.ZipFile(args.archive) as archive:
        with archive.open("UCMR5_All.txt") as raw:
            rows = csv.DictReader(io.TextIOWrapper(raw, encoding="latin1"), delimiter="\t")
            print(json.dumps(summarize(rows), indent=2))
