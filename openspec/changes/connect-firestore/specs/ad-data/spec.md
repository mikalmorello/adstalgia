## ADDED Requirements

### Requirement: Ads come from the database in small pages
The site SHALL read published ads from Firestore, no more than 24 per request.

#### Scenario: More than one page
- **WHEN** a full page of 24 has arrived
- **THEN** a "Load more" button asks for the next one

### Requirement: The site works without the database
The site SHALL show the built-in sample ads, and say so, when the first page cannot be read.

#### Scenario: Database does not answer
- **WHEN** the first request fails or returns nothing
- **THEN** the sample ads are shown with a notice
