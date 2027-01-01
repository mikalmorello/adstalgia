## ADDED Requirements

### Requirement: Readers send a photo of a missing ad
The site SHALL let a reader send one photo with what the ad is for, the comic if known, and how to credit them,
after they confirm the photo is their own.

#### Scenario: Sending fails
- **WHEN** the database refuses or can't be reached
- **THEN** the page says it did not send and keeps what was filled in

### Requirement: Submissions are reviewed first
Nothing a reader sends SHALL be readable by visitors or appear on the site until the owner adds it as an ad.

#### Scenario: Visitor tries to read a submission
- **WHEN** anyone not signed in as the owner asks for a submission
- **THEN** the database refuses

### Requirement: The waiting pile is limited
The database SHALL refuse a photo over 900,000 bytes, and any submission while 200 are waiting.
