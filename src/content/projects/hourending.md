---
title: "hourending"
url: "https://jordanotomu.github.io/hourending/"
tag: "forecasting · live daily"
tier: "featured"
stack: ["Python", "scikit-learn", "pandas", "TypeScript", "GitHub Actions"]
metrics:
    - { value: "1.80% vs 2.31%", label: "error vs ERCOT, 2022–2026" }
    - { value: "15 of 20", label: "4CP peaks flagged" }
order: 110
---

forecasts Texas electricity demand for every hour of tomorrow and scores itself daily against **ERCOT**'s own forecast. it uses only what was public by ERCOT's **14:30** deadline, and a leakage test proves it. a scheduled job publishes each forecast before its day begins, plus a **4CP** peak alert for summer days.
