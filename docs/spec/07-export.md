# Feature: Export

Users can download the concept list of the currently displayed value set for use in external tools, spreadsheets, or downstream systems.

## Overview

Clinicians, analysts, and developers often need to work with value set concepts outside of the browser — in Excel, a database, a script, or another application. Export provides a one-click download of the current concept list in common formats.

## User Flow

1. From any Value Set detail view with a concept list loaded, an "Export" button is visible in the action bar
2. User clicks the Export button
3. A small menu appears with format options:
   - **CSV** — spreadsheet-compatible, one row per concept
   - **JSON** — structured data, one object per concept
4. User selects a format
5. The file downloads immediately to the user's device

## Exported Content

The export always reflects the **currently displayed concept list**, including any active filters (version, profile, effective date). What the user sees is what they get.

### CSV Format

Each row is one concept. The header row and column order match the concept table in the UI:

- Code
- Code System
- Code System Name
- Code System Version
- Display Name

### JSON Format

A JSON array of concept objects, each with the same fields as the CSV columns.

## File Naming

The downloaded filename is derived from the value set's OID and version to make it self-identifying:

- Example CSV: `2.16.840.1.114222.4.11.837_v20200507.csv`
- Example JSON: `2.16.840.1.114222.4.11.837_v20200507.json`

## States

| State | Behavior |
|---|---|
| No value set loaded | Export button is disabled |
| Value set loaded, concepts available | Export button is enabled; clicking it opens the format menu |
| Empty concept list | Export is still available; CSV downloads with headers only, JSON downloads an empty array |
