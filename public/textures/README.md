# Textures

## paper-grain.png

`paper-grain.png` should be a ~30KB tileable paper texture PNG. Add it manually.

The CSS falls back gracefully if missing — the `body::before` overlay will simply show nothing if the file is absent, and the design still works without it.

Recommended: export a tileable 512×512 or 256×256 paper grain texture from Figma, Photoshop, or a free texture resource (e.g. transparenttextures.com, Subtle Patterns).

## halftone.svg

`halftone.svg` is a generated dot-grid SVG pattern used as a subtle overlay. It is already present in this directory.
