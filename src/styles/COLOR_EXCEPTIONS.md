# Color exceptions

Only these literal-color uses may remain after migration:

- Photo overlays and image gradients, when a token cannot express the photo-specific alpha gradient.
- Third-party brand logos that must retain their official colors.
- Chart series colors, where the data visualization requires distinct series.

All normal page, shared-component, form, table, navigation, modal, status, and surface colors must use the semantic tokens in `src/styles/theme.css`. The `check:colors` script exempts the central token declaration file; it currently reports unconverted literals elsewhere until the migration is complete.
