+++
draft = false
date = '2026-01-15T09:00:00+07:00'
title = 'Zero-Downtime Deploys with Blue-Green'
tags = ['devops', 'deployment']
+++

Rolling a new version straight over the old one means a window where requests hit a half-updated fleet. Blue-green keeps two environments and flips traffic only once the new one is proven healthy.

## Flip, then drain

Bring the green stack up beside blue, run health checks and smoke tests against it, then switch the load balancer. Keep blue warm for a few minutes so a bad release is a flip back, not a redeploy.
