---
paths:
  - "components/SettingsBottomSheet.tsx"
  - "components/SettingsInsetGrouped.tsx"
  - "components/SettingsScreenLayout.tsx"
  - "components/SupportSheet.tsx"
  - "components/ScenesSheet.tsx"
---

# Settings UI pattern

| Need | Use | Example |
|---|---|---|
| New settings sheet | `SettingsBottomSheet` | `ScenesSheet.tsx` |
| Sub-screen inside a sheet | `SettingsSheetScreen` with `onBack` and `backLabel` | `SupportSheet.tsx` |
| Group of rows | `SettingsSection` | `SupportSheet.tsx` |
| Link or toggle row | `SettingsGroupedLinkRow`, `SettingsGroupedToggleRow` | `SupportSheet.tsx` |
| Full-screen page | `SettingsScreenLayout` (no current users; prefer a sheet) | None |

- Do not rebuild header, scroll or section chrome.
- Reuse existing pickers with `variant="bottomSheet"`.
- Pass `closeTestID` when a UI flow needs to close the sheet.
- `SettingsInsetGrouped.tsx` is over 1,200 lines. Read the export you need, not the whole file.
- Colors: see `bottom-sheet-tokens.md`.
