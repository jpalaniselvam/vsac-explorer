# Feature: Version History

Users can view all published versions of a value set and switch between them to see how the concept list has changed over time.

## Overview

Value sets evolve over time — codes are added, removed, or updated as clinical guidelines change. Version History lets users navigate the full published history of a value set for a given OID.

## User Flow

1. With a value set loaded in the Value Set Lookup view, the user opens the Version History panel (via a tab, sidebar, or expandable section)
2. A list of all known versions for the current OID is displayed, each showing:
   - Version label
3. The currently displayed version is highlighted
4. User clicks any version in the list to load that version's concept expansion
5. The metadata panel and concept list update to reflect the selected version
6. User can navigate forward and backward through versions using previous/next controls

## Version List Layout

Versions are listed in reverse chronological order (newest first). The active version is visually distinguished from the others. Clicking a version is the primary navigation action — no additional confirmation is needed.

## Relationship to Value Set Lookup

Version History is a contextual panel within the Value Set Lookup view, not a standalone page. The OID remains constant; only the version being displayed changes.

## States

| State | Behavior |
|---|---|
| Loading version list | A loading indicator is shown in the version panel |
| Single version | The list shows one entry; previous/next navigation is disabled |
| No versions found | A message indicating no version history is available for this OID |
| Loading a selected version | The concept list shows a loading indicator while the version fetches |
| Network / server error | An error message in the version panel with an option to retry |
