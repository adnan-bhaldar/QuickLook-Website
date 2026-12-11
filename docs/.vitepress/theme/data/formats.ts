// Every file type group shown on the Features > File support page.
// `more` = how many further types of that group are in the official SUPPORTED_FORMATS.md
// (video and audio have no count: that file only lists examples, "most common formats").
// Icons are the inside of a 24x24 SVG (stroke style).
export const cats = [
  {
    name: "Images",
    exts: ["jpg", "png", "gif", "webp", "heic", "svg", "avif", "tiff"],
    more: 54,
    icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  },
  {
    name: "RAW Camera",
    exts: ["arw", "cr2", "nef", "dng", "raf", "orf", "rw2"],
    more: 28,
    icon: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  },
  {
    name: "Video",
    exts: ["mp4", "mkv", "avi", "mov", "webm", "wmv"],
    icon: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  },
  {
    name: "Audio",
    exts: ["mp3", "flac", "wav", "aac", "ogg", "m4a"],
    icon: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  },
  {
    name: "PDF & Docs",
    exts: ["pdf", "txt", "rtf", "csv", "log"],
    more: 24,
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
  },
  {
    name: "Office",
    exts: ["docx", "xlsx", "pptx", "odt", "ods"],
    more: 9,
    icon: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  },
  {
    name: "Code",
    exts: ["js", "ts", "py", "go", "rs", "java", "cpp", "cs"],
    more: 115,
    icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  },
  {
    name: "Web",
    exts: ["html", "css", "json", "xml", "yaml", "mhtml"],
    more: 3,
    icon: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  },
  {
    name: "Archives",
    exts: ["zip", "rar", "7z", "tar", "gz", "jar"],
    more: 19,
    icon: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/>',
  },
  {
    name: "Fonts",
    exts: ["ttf", "otf", "woff", "woff2"],
    more: 1,
    icon: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
  },
  {
    name: "Design",
    exts: ["fig", "sketch", "xd", "psd", "kra", "xcf"],
    more: 5,
    icon: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>',
  },
  {
    name: "Mail",
    exts: ["eml", "msg"],
    icon: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  },
  {
    name: "App Installers",
    exts: ["msi", "apk", "dmg", "deb", "appx", "ipa"],
    more: 11,
    icon: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  },
  {
    name: "Executables",
    exts: ["exe", "dll", "elf", "so", "bin"],
    more: 29,
    icon: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  },
];
