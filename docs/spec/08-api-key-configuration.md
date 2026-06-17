# Feature: API Key Configuration

Users provide their UMLS API key to authenticate with VSAC. This key is required to retrieve value set details and concepts, and must be configured before authenticated features become available.

## Overview

VSAC requires a personal UMLS (Unified Medical Language System) API key to access value set content. This key is issued for free by the National Library of Medicine and is tied to an individual user account. The API Key Configuration feature allows users to securely enter, save, and manage their key within the application.

## What is a UMLS API Key?

The UMLS API key is a credential obtained by registering for a free account at the NLM website. It grants access to VSAC's authenticated endpoints. Each key is personal and should not be shared.

## User Flow

### First-Time Setup

1. On first visit, or when no key is stored, the user sees a banner or prompt indicating that an API key is required
2. The prompt includes a brief explanation of what the UMLS API key is and where to get one (with a link to the NLM registration page)
3. User clicks "Configure API Key" or is directed to the Settings page
4. User enters their UMLS API key in a password-style input field (characters are hidden by default, with an option to reveal)
5. User clicks "Save"
6. A success confirmation is shown and the user is returned to their previous location

### Accessing Settings Later

1. A settings icon or "API Key" link is accessible from the application header at all times
2. User can view that a key is saved (shown as masked, e.g., `••••••••••••abcd`)
3. User can update the key by entering a new value and saving
4. User can clear the saved key, which returns the application to the unauthenticated state

## Connection Status Indicator

A subtle indicator in the application header shows whether the application has a key configured:

- **Connected** — a key is saved; authenticated features are available
- **Not configured** — no key is saved; authenticated features are unavailable and show prompts to set up the key

The indicator does not perform a live validation on every page load — it simply reflects whether a key has been saved.

## Behavior When Authentication Fails

If a saved key is rejected by VSAC (e.g., the key has expired or been revoked), the application:

1. Shows a clear error message on the affected screen
2. Indicates that the current key may be invalid
3. Provides a direct link to the Settings page to update the key

## Gated Features

Features that require authentication show a locked or disabled state when no key is configured, with an inline prompt to go to Settings. Unauthenticated features (such as the Program Browser and Tag Search page entry points) remain accessible regardless.

## States

| State | Behavior |
|---|---|
| No key saved | Authenticated features show a "Configure API Key" prompt; Settings shows an empty input |
| Key saved | Connection indicator shows "Connected"; all features are accessible |
| Key entry in progress | Input is focused; Save button becomes active when input is non-empty |
| Key saved successfully | A success message is shown briefly before dismissing |
| Key cleared | Application returns to the "No key saved" state |
| Authentication failure on a request | Error message on the affected screen with a link to Settings |
