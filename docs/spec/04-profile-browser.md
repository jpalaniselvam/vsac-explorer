# Feature: Profile Browser

Users can retrieve a value set's concept expansion using a specific expansion profile, which controls which code system versions are used to calculate the included codes.

## Overview

An expansion profile is a named algorithm that defines rules for computing a value set's concept list — primarily by specifying which version of each code system to use. Different profiles can produce different concept lists for the same value set. The Profile Browser lets users see and switch between available profiles within the Value Set Lookup view.

## What is an Expansion Profile?

For example, "Most Recent Code System Versions in VSAC" always uses the latest published versions of all code systems, while a release-specific profile locks to the versions used in a particular program release. This matters when the same logical code has different representations across code system versions.

## User Flow

1. With a value set loaded in the Value Set Lookup view, a "Profile" dropdown is shown in the filter/options bar
2. The dropdown is populated with all available profiles
3. User selects a profile from the list
4. The concept list refreshes to show the expansion under that profile
5. A visible label indicates which profile is currently active
6. User can switch profiles freely; each selection triggers a new fetch

## Profile Selector Layout

The profile selector is presented as a dropdown adjacent to the other view filters (version, effective date). The currently active profile label is always visible without opening the dropdown. A "Default" or "No profile" option is included to return to the standard expansion.

## States

| State | Behavior |
|---|---|
| Loading profiles list | The dropdown shows a loading state |
| No profile selected | The default expansion is shown (no profile applied) |
| Profile selected, loading | The concept list shows a loading indicator while refetching |
| Profile produces empty concept list | A message indicating no concepts are included under this profile |
| Network / server error | An error message with the option to clear the profile or retry |
