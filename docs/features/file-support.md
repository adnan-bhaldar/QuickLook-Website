---
title: File Support
description: Complete list of file formats supported by QuickLook natively and via plugins.
---

# File Support

<span class="ql-badge">Features</span>

QuickLook supports over **350+ file types natively**, with the plugin ecosystem extending coverage to virtually any format.

## Supported Formats

<FormatTable />

## Plugin-Extended Formats

| Plugin | Formats |
|---|---|
| OfficeViewer | Word, Excel and PowerPoint, without Office installed |
| PdfViewer-Native | `.pdf` (built on WebView2) |
| PostScriptViewer | `.ps` `.eps` |
| CADImport | `.dwg` `.dxf` `.plt` `.cgm` |

All plugins are listed on the [Available Plugins](https://github.com/QL-Win/QuickLook/wiki/Available-Plugins) wiki page.

## Format Not Listed?

If your format isn't listed, you have two options:

1. **Check the Plugin Gallery** — a community plugin may already exist
2. **Build your own plugin** — QuickLook's plugin SDK makes it straightforward

[Browse Plugins →](/features/plugins)

::: tip HEIC Support
HEIC/HEIF images require the **HEIF Image Extensions** codec from the Microsoft Store. QuickLook handles the rendering once the codec is installed.
:::
