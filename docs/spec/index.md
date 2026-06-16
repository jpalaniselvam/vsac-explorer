# VSAC Explorer — Application Overview

VSAC (Value Set Authority Center) Explorer is a web application that allows healthcare professionals, clinical informaticists, and developers to browse, search, and inspect VSAC value sets — curated collections of medical codes used in clinical quality measures (eCQMs), reporting programs, and clinical decision support tools.

## What is a Value Set?

A value set is a named collection of clinical codes (e.g., diagnoses, medications, procedures) drawn from one or more code systems such as ICD-10-CM, SNOMED CT, LOINC, or RxNorm. Value sets are authored, versioned, and published through VSAC as part of programs like CMS eCQMs. They define the criteria used to identify patient populations, interventions, or outcomes in quality measurement.

## Target Users

- **Clinical quality measure developers** building or validating eCQMs
- **Health IT analysts** verifying code coverage in EHR systems
- **EHR developers** implementing quality reporting features
- **Researchers and auditors** checking historical code sets against patient data

## Core Principles

- **Discoverability** — users can find value sets through multiple entry points: OID, program, profile, or tags
- **Transparency** — full metadata, version history, and code-level detail are always accessible
- **Portability** — concept lists can be exported for use in downstream tools

## Features

| # | Feature | Description |
|---|---|---|
| 1 | [Value Set Lookup](./01-value-set-lookup.md) | Retrieve and inspect a value set by its unique identifier (OID) |
| 2 | [Program Browser](./02-program-browser.md) | Explore value sets through the programs and releases that govern them |
| 3 | [Version History](./03-version-history.md) | View all published versions of a value set and navigate between them |
| 4 | [Profile Browser](./04-profile-browser.md) | Retrieve value sets filtered by a specific expansion profile |
| 5 | [Tag Search](./05-tag-search.md) | Discover value sets through tag name and value pairs |
| 6 | [Effective Date Lookup](./06-effective-date-lookup.md) | Retrieve the value set version active on a specific historical date |
| 7 | [Export](./07-export.md) | Download a value set's concept list in CSV or JSON format |
| 8 | [API Key Configuration](./08-api-key-configuration.md) | Securely connect to VSAC using a personal UMLS API key |

## Key Concepts

**OID (Object Identifier)** — A globally unique identifier for a value set (e.g., `2.16.840.1.114222.4.11.837`). The primary way to look up a specific value set.

**Concept** — A single clinical code entry within a value set, identified by its code, the code system it belongs to, and a human-readable display name.

**Program** — An organizational context under which value sets are published (e.g., "CMS eCQM"). Programs have one or more releases.

**Release** — A versioned snapshot of value sets within a program, published at a specific date.

**Profile** — A named expansion algorithm that determines which version of each code system to use when calculating the codes included in a value set.

**Tag** — A name-value pair used to group related value sets (e.g., tag name: "CMS eMeasure ID", tag value: "CMS68v9").
