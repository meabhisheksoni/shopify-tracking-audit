#!/usr/bin/env node
/**
 * Free zero-dependency Shopify Meta Pixel / CAPI & beacon log checker.
 * Full remediation playbook & checklists: https://meabhisheksoni.github.io/shopify-tracking-audit/
 *
 * Usage:
 *   node pixel-check.mjs sample.log
 *   cat network.txt | node pixel-check.mjs
 */
import fs from 'node:fs';

export function analyzeTrackingLog(rawText) {
  const lines = String(rawText || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const eventCounts = {};
  let missingEventId = 0;
  const beaconFailures = [];
  let filteredNoise = 0;

  for (const line of lines) {
    if (/facebook\.com\/tr/i.test(line)) {
      const evMatch = line.match(/[?&]ev=([A-Za-z0-9_]+)/i);
      const ev = evMatch ? evMatch[1] : 'PageView';
      eventCounts[ev] = (eventCounts[ev] || 0) + 1;
      if (!/[?&]eid=[^&\s]+/i.test(line)) missingEventId += 1;
      continue;
    }
    const statusMatch = line.match(/\b(400|401|403|404|422|429|5\d{2})\b/);
    if (statusMatch) {
      const status = Number(statusMatch[1]);
      if (status === 403 || status === 429) filteredNoise += 1;
      else beaconFailures.push({ status, url: line.split('?')[0].slice(0, 120) });
    }
  }

  const duplicates = Object.entries(eventCounts)
    .filter(([, count]) => count > 1)
    .map(([event, count]) => ({ event, count }));

  const riskScore = beaconFailures.length * 2 + duplicates.length * 2 + (missingEventId > 0 ? 1 : 0);
  const grade = riskScore >= 3 ? 'HIGH_RISK' : riskScore >= 1 ? 'NEEDS_REVIEW' : 'CLEAN';

  return {
    linesScanned: lines.length,
    eventCounts,
    duplicates,
    missingEventId,
    beaconFailures,
    filteredNoise,
    grade,
  };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const fileArg = process.argv[2];
  const raw = fileArg ? fs.readFileSync(fileArg, 'utf8') : fs.readFileSync(0, 'utf8');
  console.log(JSON.stringify(analyzeTrackingLog(raw), null, 2));
}
