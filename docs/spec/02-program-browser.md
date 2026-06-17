# Feature: Program Browser

Users can discover value sets by browsing the programs and releases they belong to, without needing to know an OID in advance.

## Overview

Programs are organizational contexts under which value sets are published and maintained. Each program has one or more releases — versioned snapshots published at a specific date. The Program Browser lets users navigate from a program down to a release, then look up a value set within that context.

## User Flow

### Browsing Programs

1. User navigates to the Programs page
2. A list of all available programs is displayed, each showing:
   - Program name
   - Description
3. User clicks a program to open its detail view

### Browsing Releases

1. The program detail view shows a list of all releases for that program, each showing:
   - Release name
   - Release date
   - Published status (published or draft)
2. Releases are ordered from most recent to oldest
3. User selects a release

### Viewing a Value Set within a Release

1. After selecting a release, the user can enter an OID to retrieve that value set as it exists under that specific release
2. The Value Set Lookup detail view opens, pre-filtered to the selected release context
3. A breadcrumb or context label shows the active program and release

## Programs List Layout

The programs list is displayed as cards or rows, scannable at a glance. Each entry shows the program name prominently and a description below it. A count of releases may be shown as a secondary detail.

## States

| State | Behavior |
|---|---|
| Loading programs | A loading indicator is shown while the list fetches |
| No programs available | A message indicating no programs could be loaded |
| Program with no releases | The release list is empty, with a message indicating this |
| Release selected, no OID | A prompt to enter an OID to retrieve the value set for that release |
| Network / server error | An error message with an option to retry |
