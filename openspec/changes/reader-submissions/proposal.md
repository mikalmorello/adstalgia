## Why
Readers can offer a missing ad, but the contact form can't take a photo.

## What Changes
- A page, `/submit`, where a reader sends one photo with what it is for, the comic, and how to credit them.
- Submissions wait in the database, unseen by visitors, until the owner reviews them with `scripts/submissions.js`.
- The contact page is a plain contact form again.

## Capabilities
### Modified Capabilities
- `submissions`: readers can attach a photo

## Impact
Firestore rules gain their first visitor write. Stays on the free Spark plan, which has no card to bill.
