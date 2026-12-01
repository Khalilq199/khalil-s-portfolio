# Self-hosted portfolio fonts

Downloaded 2026-10-07 from Google's official Google Fonts distribution. Only normal-style Latin subsets used by the portfolio are included; no italics or additional language subsets are downloaded.

## Instrument Sans

- Upstream: https://github.com/Instrument/instrument-sans
- Distribution: https://fonts.google.com/specimen/Instrument+Sans
- File: `instrument-sans-latin-variable.woff2` (variable weight 400–700, normal width)
- Exact download: https://fonts.gstatic.com/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0SZe1Q.woff2
- License and copyright notice: `Instrument-Sans-OFL.txt`, copied without modification from https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentsans/OFL.txt

## IBM Plex Mono

- Upstream: https://github.com/IBM/plex
- Distribution: https://fonts.google.com/specimen/IBM+Plex+Mono
- Files: `ibm-plex-mono-latin-400.woff2` (regular) and `ibm-plex-mono-latin-500.woff2` (medium). This distribution provides static weights, so only the two used weights are included.
- Exact downloads:
  - https://fonts.gstatic.com/s/ibmplexmono/v20/-F63fjptAgt5VM-kVkqdyU8n1i8q1w.woff2
  - https://fonts.gstatic.com/s/ibmplexmono/v20/-F6qfjptAgt5VM-kVkqdyU8n3twJwlBFgg.woff2
- License and copyright notice: `IBM-Plex-Mono-OFL.txt`, copied without modification from https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexmono/OFL.txt

Both families are licensed under SIL Open Font License 1.1. Font binaries are unmodified; the original names remain embedded. Runtime loading uses local files only, with `font-display: swap` and system fallbacks. Only Instrument Sans is preloaded.
