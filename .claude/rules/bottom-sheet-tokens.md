---
paths:
  - "components/*Sheet*.tsx"
  - "components/Settings*.tsx"
  - "components/settingsScreenTokens.ts"
  - "components/bottomSheetTheme.ts"
---

# Sheet color tokens

Every sheet is built on `BaseBottomSheet`. Tokens come from `useTheme()`; never use literal colors.

| UI | Tokens |
|---|---|
| Settings-style sheets (`SupportSheet`, `ScenesSheet`, Tips) | `settingsSheetBackground`, `settingsLabel`, `settingsSecondaryLabel`, `settingsTertiaryLabel`, `settingsLink`, `settingsSeparator` |
| Older sheets (`SettingsSheet`, `ExerciseDetailSheet`) | `bottomSheetBg`, `bottomSheetText`, `bottomSheetSecondaryText`, `bottomSheetSeparator` |

Avoid `sceneBackground`, `accentPrimary`, `accentMuted`, `textOnAccent` and `borderSubtle` in sheets, so they
stay neutral across the grounded, calm and uplifting themes. An accent may appear inside a preview swatch.
