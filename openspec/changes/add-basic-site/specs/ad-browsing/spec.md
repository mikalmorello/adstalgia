## ADDED Requirements

### Requirement: Visitors can find ads
The site SHALL list ads and let visitors search their words and filter by product type and decade.

#### Scenario: Searching the words of an ad
- **WHEN** a visitor types words that appear in an ad
- **THEN** only ads containing all of those words are listed

#### Scenario: Nothing matches
- **WHEN** no ad matches
- **THEN** the site says so and suggests changing the search

### Requirement: Long lists load in pages
The site SHALL show at most 24 ads until the visitor asks for more.

#### Scenario: More than 24 ads
- **WHEN** more than 24 ads match
- **THEN** a "Load more" button is shown
