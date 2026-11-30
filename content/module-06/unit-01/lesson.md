# Lesson — Estimate the busy release window

## 1. Find the peak

**In simple words**

A station might serve a hundred people all day. Most arrive just before one train. The queue depends on when they come, even if today’s total is ordinary.

**The technical way**

Capacity estimates separate users, issued reports, data rows and requests. The **peak rate** estimates requests per second in a stated window. Estimate the busiest relevant window separately from the average.

**See it**

For 50 schools with 400 reports each, three reads per report gives 60,000 requests. Spread over 600 seconds, the case estimate is 100 requests per second.

**Learn more (free)**

- [The four golden signals](https://sre.google/sre-book/monitoring-distributed-systems/#xref_monitoring_golden-signals) (read · 559 words · about 3 min)

## 2. Keep units visible

**In simple words**

A shopkeeper needs one shelf for boxes and one queue for customers. Box volume tells them how much space to leave. Customers per minute tell them how fast to serve.

**The technical way**

Rows describe records. Bytes estimate how much storage they occupy. Requests per second measure traffic. Divide bytes by 1,000,000 for decimal MB, or by 1,048,576 for MiB.

**See it**

Twenty thousand reports at 12,000 bytes each take 240,000,000 bytes. That is 240 decimal MB, about 229 MiB.

**Learn more (free)**

- [Decimal SI prefixes](https://www.bipm.org/en/measurement-units/si-prefixes) (read · 252 words · about 2 min)

## 3. Change one assumption

**In simple words**

Suppose deliveries arrive twice as quickly, but the number of boxes stays the same. The floor space holds the same total. The door may become the first problem.

**The technical way**

A **sensitivity analysis** changes one input while holding the others fixed. Name the affected bottleneck and the observation that could replace the assumed value. Separate origin requests from cache hits.

**See it**

Halving the release window doubles the request rate. The stored reports remain the same size. Under D-218, a reprint reads an issued snapshot already in storage.

**Learn more (free)**

- [Read PostgreSQL table I/O counts](https://www.postgresql.org/docs/current/monitoring-stats.html#MONITORING-PG-STATIO-ALL-TABLES-VIEW) (read · 197 words · about 1 min)

**Release estimate**

```text
schools × pupils per school × reads per report ÷ window in seconds
                   produces requests per second
```

**Words to remember**

[Peak rate](/glossary#peak-rate) · [Sensitivity analysis](/glossary#sensitivity-analysis)
