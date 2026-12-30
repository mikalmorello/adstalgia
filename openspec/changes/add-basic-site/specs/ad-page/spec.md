## ADDED Requirements

### Requirement: Each ad has its own page
The site SHALL give each ad a page with its picture, its words as text, its details and every comic it ran in.

#### Scenario: Opening a direct link
- **WHEN** a visitor opens an ad's address
- **THEN** that ad's page is shown

#### Scenario: Viewing the original
- **WHEN** a visitor chooses "Original scan"
- **THEN** the original scan is shown in place of the illustration

### Requirement: Extras appear only when known
The site SHALL show what arrived and a link to buy only for ads that have them.

#### Scenario: Nothing known
- **WHEN** an ad has neither
- **THEN** no empty section is shown
