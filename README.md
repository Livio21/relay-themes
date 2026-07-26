# Relay themes

Community-maintained, data-only theme packs for [Relay](https://github.com/Livio21/Relay).

Each directory in `themes/` contains one `theme.json`. Packs may set Relay's color tokens and choose host-rendered layouts, artwork bleed, bounded effects, system font families, borders, radius, fills, shadows, and built-in control symbols. They cannot include executable code, CSS, scripts, font files, remote assets, or shaders.

## Add a theme

1. Fork this repository and create `themes/<your-theme>/theme.json`.
2. Give it a unique lowercase ID such as `yourname.theme-name`.
3. Run `npm run validate`.
4. Open a pull request with a short description and screenshots.

Relay ships `Material 3 Dark` and `Zune` as bundled copies of the packs here. Community packs can be imported from a downloaded JSON file in **Settings → Theme Packs**.
