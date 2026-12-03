+++
draft = false
date = '2026-02-20T09:00:00+07:00'
title = 'Structured Logging in Go with slog'
tags = ['go', 'observability']
+++

Free-text logs are fine until you need to search them. Once you are grepping production at 2am, you want fields, not sentences. Go's `log/slog` gives you structured records without a third-party dependency.

## Attach context, not strings

Pass key-value attributes instead of formatting them into the message. A logger carrying `service` and `request_id` turns a wall of lines into something you can filter, and the same handler can emit JSON in prod and text in dev.
