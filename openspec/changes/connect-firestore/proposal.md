## Why
Real ads should come from the database, not from files in a public repo.

## What Changes
- The site reads published ads from Firestore, 24 at a time, and shows the placeholders if it can't.
- `scripts/push-ads.js` writes `ads.json` to the database.

## Capabilities
### New Capabilities
- `ad-data`: where ads are read from and what happens when that fails

## Impact
Firestore on the free Spark plan. Search and filters cover only the ads loaded so far.
