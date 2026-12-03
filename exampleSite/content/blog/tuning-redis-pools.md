+++
draft = false
date = '2026-06-10T09:00:00+07:00'
title = 'Sizing Redis Connection Pools'
tags = ['redis', 'performance']
+++

A Redis client that opens connections without bounds will happily exhaust file descriptors on both ends under load. The fix is a small, well-sized pool, not a bigger server.

## Start from the workload

Pool size should track concurrent in-flight commands, not request volume. Measure the former with a short load test, add a little headroom, and cap it. A pool of twenty saturated connections usually beats two hundred mostly-idle ones.
