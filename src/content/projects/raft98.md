---
title: "raft98"
url: "https://github.com/jordanotomu/raft98"
tag: "distributed systems"
tier: "featured"
stack: ["Go", "Raft", "no dependencies"]
metrics:
    - { value: "2,000 fault runs", label: "per test pass" }
demo: { src: "/assets/projects/raft98.gif", alt: "one node is cut off with the leader and a write there goes nowhere. the other three elect a new leader and carry on." }
order: 108
---

a **Raft** key-value store you can crash, split and watch recover, on a Windows 98 desktop. leader election, log replication, snapshots and a write-ahead log in plain **Go**. tested with a deterministic fault simulator and a linearizability checker.
