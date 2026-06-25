# Dev Tools

A client-side-only website offering a focused, growing catalog of everyday developer utilities (JSON formatting, YAML checking, regex testing, cron parsing, etc.). All work happens in the browser; nothing is sent to a server.

## Language

**Tool**:
A single self-contained utility that takes user input, transforms it entirely in the browser, and shows a result. Has a stable identity (slug), a display name, a category, and its own page.
_Avoid_: Widget, plugin, app, feature

**Tool Registry**:
The single source of truth listing every Tool and its metadata; navigation, search, and routing are generated from it rather than hand-maintained.
_Avoid_: Catalog, manifest, index (when referring to this structure)

**Category**:
A grouping label attached to a Tool (e.g. "Formatters", "Validators", "Encoders") used to organize the catalog in navigation and search.
_Avoid_: Section, group, tag

## Relationships

- The **Tool Registry** contains many **Tools**
- Each **Tool** belongs to exactly one **Category**
- Navigation and search are derived from the **Tool Registry**, never hand-written per **Tool**

## Example dialogue

> **Dev:** "When I add a new **Tool**, what do I have to touch?"
> **Domain expert:** "Only the **Tool** itself plus one entry in the **Tool Registry** — its slug, name, and **Category**. Nav and search pick it up automatically."

## Flagged ambiguities

- _(none yet)_
