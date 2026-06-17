# Feature: Value Set Lookup

Users can retrieve and inspect a value set by entering its OID (Object Identifier). This is the primary entry point for the application.

## Overview

The Value Set Lookup screen serves as the main workspace. All other features — version history, profile selection, effective date, and export — are accessible from this view once a value set is loaded.

## User Flow

1. User arrives at the home screen and sees a prominent OID search field
2. User types or pastes an OID and submits
3. The application fetches and displays the value set in two sections:
   - **Metadata panel** — summary information about the value set
   - **Concept list** — all codes included in the value set

## Metadata Panel

The metadata panel shows:

- **Display Name** — the human-readable name of the value set
- **OID** — the unique identifier, shown for reference and easy copying
- **Version** — the version label for the retrieved expansion
- **Status** — whether the value set is Active or Inactive
- **Revision Date** — when the value set was last revised
- **Source** — the organization that authored or stewards the value set
- **Purpose** — the intended clinical use of the value set
- **Type** — the classification of the value set (e.g., Grouping, Extensional)
- **Binding** — the binding type (e.g., Dynamic, Static)

## Concept List

The concept list displays all codes included in the value set as a table with the following columns:

| Column | Description |
|---|---|
| Code | The clinical code (e.g., `J18.9`) |
| Code System | The identifier of the code system the code belongs to |
| Code System Name | The human-readable name of the code system (e.g., "ICD-10-CM") |
| Code System Version | The version of the code system used |
| Display Name | The human-readable label for the code |

Users can:

- **Search within concepts** — filter the visible rows by typing in a search field; matches against code, display name, and code system name
- **Sort by column** — click any column header to sort ascending or descending
- **See the total concept count** — displayed above the table

## States

| State | Behavior |
|---|---|
| Empty (no OID entered) | Prompt instructing the user to enter an OID to get started |
| Loading | A loading indicator is shown while the value set is being fetched |
| Not found | A clear message that no value set was found for the given OID |
| Authentication error | A prompt to configure a valid UMLS API key, with a link to the settings |
| Value set with no concepts | Metadata is displayed but the concept section shows a message that no concepts are included |
| Network / server error | An error message with an option to retry |
