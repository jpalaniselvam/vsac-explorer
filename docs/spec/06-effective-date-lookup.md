# Feature: Effective Date Lookup

Users can retrieve the version of a value set that was active (published) on or before a specific date. This supports point-in-time auditing of clinical data.

## Overview

When auditing patient records, claims, or clinical data captured in the past, analysts need to know which codes were part of a value set at the time the data was recorded — not necessarily the current version. The Effective Date Lookup addresses this by retrieving the value set expansion that was valid on a chosen date.

## Use Case

An analyst reviewing patient data from January 2021 wants to verify whether a diagnosis code was included in the "Diabetes" value set at that time. They enter the OID and set the effective date to January 1, 2021, and the application returns the expansion as it existed then.

## User Flow

1. With a value set loaded in the Value Set Lookup view, an "Effective Date" date picker is visible in the filter/options bar
2. User selects a date using the date picker
3. The concept list refreshes to show the expansion that was published on or before the selected date
4. A visible label indicates the effective date currently being applied
5. User can clear the date to return to the default (latest) expansion

## Relationship to Other Filters

Effective Date is one of several filters in the Value Set Lookup view, alongside Profile and Version. When an effective date is set, the version selector reflects the resolved version for that date. Effective Date and Version are mutually exclusive — selecting one clears the other.

## Date Input

The date picker presents a calendar. The user can also type a date directly. The picker enforces a valid date format and does not allow future dates beyond today.

## States

| State | Behavior |
|---|---|
| No date selected | The latest available expansion is shown |
| Date selected, loading | The concept list shows a loading indicator while refetching |
| No expansion found for the date | A message indicating no published version existed on or before that date |
| Date cleared | The view resets to the default (latest) expansion |
| Network / server error | An error message with an option to retry or clear the date |
