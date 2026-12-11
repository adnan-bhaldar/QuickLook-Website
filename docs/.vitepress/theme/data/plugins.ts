// The plugin cards on the Features > Plugins page.
// Icons are the inside of a 24x24 SVG (stroke style).
export const plugins = [
  {
    name: "OfficeViewer",
    author: "QL-Win",
    desc: "Word, Excel and PowerPoint previews without Office installed.",
    exts: [".docx", ".xlsx", ".pptx"],
    url: "https://github.com/QL-Win/QuickLook/wiki/Available-Plugins",
    delay: ".05s",
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
  },
  {
    name: "PdfViewer-Native",
    author: "QL-Win",
    desc: "Native PDF viewing built on WebView2.",
    exts: [".pdf"],
    url: "https://github.com/QL-Win/QuickLook/wiki/Available-Plugins",
    delay: ".1s",
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
  },
  {
    name: "PostScriptViewer",
    author: "QL-Win",
    desc: "Preview PostScript and Encapsulated PostScript files.",
    exts: [".ps", ".eps"],
    url: "https://github.com/QL-Win/QuickLook/wiki/Available-Plugins",
    delay: ".15s",
    icon: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  },
  {
    name: "CADImport",
    author: "QL-Win",
    desc: "Preview CAD drawings and plotter files.",
    exts: [".dwg", ".dxf", ".plt", ".cgm"],
    url: "https://github.com/QL-Win/QuickLook/wiki/Available-Plugins",
    delay: ".2s",
    icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
  },
]
