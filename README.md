# Update Log System

This directory contains the update log system for Altara State Roleplay.

## Files

- `index.html` - Main HTML page that displays the update log
- `update-log.py` - Contains all past updates in YAML format
- `informasi.yml` - Contains upcoming features and changes

## Format

The update log follows this format:

```
New Version [Name] [version] [Type]
[+] Added feature description
[=] Changed feature description
[!] Fixed bug description
[-] Removed feature description
[?] Note: additional information
[@] Optimization: performance improvement
[~] Buff/Nerf: balance change
    + Sub-item detail
    - Sub-item detail
```

## How It Works

1. The `index.html` file uses JavaScript to fetch `update-log.yaml`
2. It parses the YAML-like format into sections
3. It displays each version in a card layout with color-coded categories
4. Newest versions appear first
5. The page automatically refreshes every 5 minutes to show updates

## Customization

To add a new update:
1. Add a new "New Version [Name] [version] [Type]" line to `update-log.yaml`
2. Add entries using the appropriate category prefixes:
   - `[+]` for additions
   - `[=]` for changes
   - `[!]` for fixes
   - `[-]` for removals
   - `[?]` for notes
   - `[@]` for optimizations
   - `[~]` for buffs/nerfs
3. Indent sub-items with spaces for nested details

## Features

- Responsive design for mobile and desktop
- Color-coded categories for easy scanning
- Animated transitions
- Auto-refresh capability
- Error handling and loading states
- Timestamp showing last update