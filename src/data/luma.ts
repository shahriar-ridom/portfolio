/**
 * Everything the /luma product page says about Luma. Source: the Luma README, CHANGELOG and releases
 * (github.com/shahriar-ridom/luma). Keep every claim there first: no invented features, numbers or users.
 */

export const lumaRepo = "https://github.com/shahriar-ridom/luma";
export const lumaReleases = `${lumaRepo}/releases/latest`;

export const luma = {
  name: "Luma",
  tagline: "A calm, fast file manager for Linux.",
  summary:
    "Luma is a native file manager built in Rust with GTK4 and libadwaita. It pairs the polish of macOS Finder with the power of Dolphin, and it stays out of your way.",
  /** Meta description and JSON-LD description. Keep it under 160 characters. */
  description:
    "Luma is a free, native Linux file manager built in Rust and GTK4: four views, Quick Look, a convert wheel, Git badges, undo and Disk Manager.",
  license: "GPL-3.0",
  requirements: "GTK 4.12+ and libadwaita 1.5+: Ubuntu 24.04+, Debian 13+, Fedora 40+, or any current rolling distribution.",
} as const;

/** The four reasons, from the README's "Why Luma?". */
export const lumaWhy = [
  {
    title: "Native and quick",
    body: "Rust on GTK4, libadwaita and GIO. Folders open at once, thumbnails load in the background, and big copies never freeze the window.",
  },
  {
    title: "Calm by design",
    body: "A floating glass sidebar, tab chips, light and dark themes that follow your system accent, and your choice of icon pack.",
  },
  {
    title: "Tools built in",
    body: "Quick Look, a convert wheel, batch rename, duplicate finder, file compare, Git, tags, Disk Manager, Google Drive and network shares.",
  },
  {
    title: "Safe with your files",
    body: "Nothing is overwritten without asking, Ctrl+Z takes changes back, and admin actions show the exact command first.",
  },
] as const;

export type LumaShot = {
  file: string;
  alt: string;
};

export const lumaShots = {
  list: {
    file: "list",
    alt: "Luma in dark mode: a project folder in list view, with the sidebar, two tabs, the folder path and, in the title bar, the selected file's name and size.",
  },
  grid: { file: "grid", alt: "Luma's grid view showing a Pictures folder as large thumbnails." },
  gallery: {
    file: "gallery",
    alt: "Luma's gallery view: one large picture on top and a filmstrip of the rest of the folder below.",
  },
  quickLook: {
    file: "quick-look",
    alt: "Quick Look open on a zip file, listing the folders and files inside it with their sizes, without extracting it.",
  },
  convert: {
    file: "convert-wheel",
    alt: "The convert wheel open over a folder of pictures, with image formats arranged in a circle around the pointer.",
  },
  menu: {
    file: "context-menu",
    alt: "Luma's right-click menu on a file: Open, Open With, Cut, Copy, Paste, Rename, Move to Trash, Compress, Tags, More and Properties. Git badges mark one changed file and one new file.",
  },
  light: { file: "light", alt: "Luma in light mode, showing the same project folder in list view." },
} as const satisfies Record<string, LumaShot>;

/** The big feature rows, each paired with a real screenshot. Shortcuts are written as key lists. */
export const lumaFeatures = [
  {
    id: "views",
    eyebrow: "Browse",
    title: "Four views, one keystroke apart.",
    body: "Switch between icons, list, columns and gallery without leaving the folder. Thumbnails load in the background, and list columns stay readable in a narrow window.",
    points: [
      { text: "Grid, list, column and gallery views", keys: ["Ctrl", "1–4"] },
      { text: "Tabs that come back next time you open Luma", keys: ["Ctrl", "T"] },
      { text: "Split view for two folders side by side", keys: ["F3"] },
      { text: "Filter the folder as you type", keys: ["Ctrl", "F"] },
    ],
    shot: lumaShots.grid,
  },
  {
    id: "quick-look",
    eyebrow: "Preview",
    title: "Quick Look, with Space.",
    body: "Select a file and press Space for a preview, even of what is inside an archive. Arrow keys step through the folder, Enter opens the file, and Space or Esc closes it.",
    points: [
      { text: "Pictures, video and audio with album art" },
      { text: "PDFs page by page, up to 300 pages" },
      { text: "Word, Excel, PowerPoint and OpenDocument files, in a macro-free LibreOffice profile" },
      { text: "ZIP, TAR, 7z, RAR and ISO contents, without extracting" },
    ],
    shot: lumaShots.quickLook,
  },
  {
    id: "convert",
    eyebrow: "Convert",
    title: "Change a format without opening another app.",
    body: "Select files and press Ctrl+Shift+Space. A wheel of formats opens around the pointer: press 1 to 8, or pick Customize for size, quality and a file-size limit.",
    points: [
      { text: "Pictures: PNG, JPEG, WebP, AVIF, GIF, TIFF, BMP, ICO and PDF" },
      { text: "Video and audio: MP4, WebM, MKV, MOV, MP3, M4A, OGG, Opus, FLAC and WAV" },
      { text: "PDF pages to pictures, and office documents between formats" },
      { text: "Results never replace a file, and Ctrl+Z takes them back" },
    ],
    shot: lumaShots.convert,
  },
  {
    id: "settings",
    eyebrow: "Make it yours",
    title: "Your system's file manager, if you want it.",
    body: "One switch in Settings makes Luma the folder handler for your desktop. Another lets browsers and editors use Luma's own Open and Save dialog. Turn either off and the old one comes back.",
    points: [
      { text: "Light, dark or system theme, with your accent colour" },
      { text: "Your icon theme, or Luma's own icons" },
      { text: "Every shortcut can be changed or turned off" },
      { text: "Custom actions and opt-in plugins" },
    ],
    shot: lumaShots.light,
  },
] as const;

/** Everything else in the README's feature list, one line each. */
export const lumaMore = [
  { title: "Activity Island", body: "A pill in the title bar with folder size, selection, and live progress for copies, with Pause, Cancel and Retry." },
  { title: "Undo", body: "Ctrl+Z takes back renames, moves, copies, conversions and moves to Trash." },
  { title: "Search and duplicates", body: "Search by name, text, type, size and date. Find identical files and keep at least one copy." },
  { title: "Git built in", body: "Status badges, branch and ahead/behind in the status bar, and stage, commit, pull and push from the menu." },
  { title: "Tags", body: "Tag files across folders with Alt+T and filter them from the sidebar." },
  { title: "Archives", body: "Create, extract and browse archives, including encrypted ones, from the right-click menu." },
  { title: "Network and cloud", body: "SFTP, SMB, FTP and WebDAV through GVfs, and Google Drive mounted with rclone." },
  { title: "Disk Manager", body: "Clean caches and logs, read SMART drive health, run file system checks, and schedule cleanups." },
  { title: "Updates", body: "A daily check for new releases, checked against SHA256SUMS before installing. You can turn it off." },
] as const;

/** Safety promises, each one a line in the README. Shown on the dark band. */
export const lumaSafety = [
  { title: "No silent overwrites", body: "A name clash opens a dialog. Moves between drives delete the source only after the copy finishes." },
  { title: "Undo for everyday changes", body: "Renames, moves, copies, conversions and Trash deletes can all be taken back." },
  { title: "No shell in between", body: "Commands and custom actions run as argument lists, never through a shell." },
  { title: "You see admin commands first", body: "Administrator actions come from a fixed list, show the exact command, and ask through pkexec." },
] as const;

export type DistroRow = {
  id: string;
  label: string;
  distros: string;
  /** Matches the release asset for x86_64. */
  pattern: RegExp;
  install: string;
};

/** The README's one-line install: install.sh in the repo picks the package for the distribution. */
export const lumaInstall = {
  command: "curl -fsSL https://raw.githubusercontent.com/shahriar-ridom/luma/main/install.sh | sh",
  script: `${lumaRepo}/blob/main/install.sh`,
  body: "It picks the package for your distribution, checks it against the release's checksums and installs it. Ubuntu, Debian, Fedora and Arch get their own package; other distributions get the portable tarball or the AppImage, and systems no prebuilt file runs on, such as Alpine, build it from source. Run it again to update.",
} as const;

/** Install commands from the README's "Get Luma" table. */
export const lumaDistros: DistroRow[] = [
  {
    id: "deb",
    label: "Debian package",
    distros: "Ubuntu, Debian, Linux Mint, Pop!_OS",
    pattern: /^luma_[\d.]+-\d+_amd64\.deb$/,
    install: "sudo apt install ./luma_*_amd64.deb",
  },
  {
    id: "arch",
    label: "Arch package",
    distros: "Arch, CachyOS, Manjaro, EndeavourOS",
    pattern: /^luma-[\d.]+-\d+-x86_64\.pkg\.tar\.zst$/,
    install: "sudo pacman -U luma-*.pkg.tar.zst",
  },
  {
    id: "rpm",
    label: "RPM package",
    distros: "Fedora",
    pattern: /^luma-[\d.]+-\d+\.[a-z0-9]+\.x86_64\.rpm$/,
    install: "sudo dnf install ./luma-*.rpm",
  },
  {
    id: "appimage",
    label: "AppImage",
    distros: "Any Linux distribution",
    pattern: /^luma-[\d.]+-x86_64\.AppImage$/,
    install: "chmod +x luma-*.AppImage && ./luma-*.AppImage",
  },
  {
    id: "tarball",
    label: "Portable tarball",
    distros: "Any distribution, installed to a folder",
    pattern: /^luma-[\d.]+-x86_64-linux\.tar\.gz$/,
    install: "tar xf luma-*-x86_64-linux.tar.gz && ./install.sh",
  },
];

/** A short set from the README's shortcut table. The full list lives in docs/shortcuts.md. */
export const lumaShortcuts = [
  { action: "Quick Look", keys: [["Space"]] },
  { action: "Convert wheel", keys: [["Ctrl", "Shift", "Space"]] },
  { action: "Grid, list, column, gallery", keys: [["Ctrl", "1"], ["Ctrl", "4"]], range: true },
  { action: "New tab", keys: [["Ctrl", "T"]] },
  { action: "Split view", keys: [["F3"]] },
  { action: "Filter this folder", keys: [["Ctrl", "F"]] },
  { action: "Search files", keys: [["Ctrl", "Shift", "F"]] },
  { action: "Rename", keys: [["F2"]] },
  { action: "Undo", keys: [["Ctrl", "Z"]] },
  { action: "Open terminal here", keys: [["F4"]] },
] as const;

export const lumaFaq = [
  {
    q: "Which distributions does Luma run on?",
    a: "Any distribution with GTK 4.12+ and libadwaita 1.5+, such as Ubuntu 24.04+, Debian 13+, Fedora 40+ and rolling distributions like Arch. The AppImage brings its own libraries. There are x86_64 and ARM64 builds.",
  },
  {
    q: "Is it free?",
    a: "Yes. Luma is free software under the GNU General Public License v3.0, and the full source is on GitHub.",
  },
  {
    q: "Will it replace my current file manager?",
    a: "Only if you turn on Settings → General → Default file manager. Turning it off restores the file manager you had before.",
  },
  {
    q: "How does Luma update?",
    a: "Once a day it checks GitHub for a new release and offers to install it. The download is checked against the release's SHA256SUMS, and your tabs come back after the restart. You can turn the daily check off in Settings.",
  },
  {
    q: "Some features say a tool is missing. Why?",
    a: "A few features use tools you may not have installed: ffmpeg for video, ImageMagick for pictures, poppler-utils for PDFs, LibreOffice for office files, rclone for Google Drive and gvfs for network shares. The README lists one install command per distribution.",
  },
  {
    q: "Where are my settings kept?",
    a: "In ~/.local/share/luma/luma.sqlite: bookmarks, tags, tabs, preferences, custom actions and plugins. Delete that file to reset Luma.",
  },
] as const;
