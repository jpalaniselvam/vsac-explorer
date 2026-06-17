# Feature: Tag Search

Users can discover value sets through tags — a categorization system used by VSAC to group related value sets into named collections.

## Overview

Tags provide an alternative discovery path for users who do not know a specific OID but are looking for value sets associated with a measure, program initiative, or clinical topic. Each tag has a name (the category) and one or more values (the members of that category).

## What are Tags?

A tag name defines a category of grouping (e.g., "CMS eMeasure ID"), and a tag value identifies a specific entry in that category (e.g., "CMS68v9"). Value sets can be tagged with multiple name-value pairs. Selecting a tag name and value returns all value sets that belong to that collection.

## User Flow

1. User navigates to the Tag Search page
2. A dropdown lists all available tag names
3. User selects a tag name
4. A second dropdown populates with all values for the selected tag name
5. User selects a tag value
6. The application retrieves all value sets associated with that tag name-value pair
7. Results are displayed as a list, each showing:
   - Display name
   - OID
   - Version
   - Status
8. User clicks a result to open it in the Value Set Lookup detail view

## Results List Layout

Results are shown as a scannable list or table. The display name is the primary identifier, with the OID and version shown as secondary information. If a result has a status of "Inactive", this is visually indicated.

## Cascading Selectors

The tag name and tag value selectors are dependent — the value selector is disabled and empty until a tag name is selected. Once a tag name is chosen, the value selector immediately populates. This cascade makes it clear that both selections are required before results are shown.

## States

| State | Behavior |
|---|---|
| No tag name selected | Only the tag name dropdown is active; results area shows a prompt |
| Tag name selected, no value | Value dropdown is active and populated; results area shows a prompt to select a value |
| Loading tag names | Tag name dropdown shows a loading state |
| Loading tag values | Value dropdown shows a loading state after tag name is selected |
| Loading results | A loading indicator is shown in the results area |
| No results | A message indicating no value sets are tagged with the selected pair |
| Network / server error | An error message in the relevant step (tag names, tag values, or results) with a retry option |
