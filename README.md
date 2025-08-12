# File Organizer Script (Node.js)

This Node.js script automatically organizes files in a specified directory into subfolders based on their file extensions.  
For example, if the folder contains `.png`, `.txt`, and `.pdf` files, it will create `png/`, `txt/`, and `pdf/` subfolders and move the files accordingly.

---

## Features
- Organizes files by extension.
- Automatically creates subfolders if they don’t exist.
- Skips `.js` and `.json` files.
- Works on Windows, macOS, and Linux.

---

## Prerequisites
- **Node.js** v14 or later installed on your system.
- Basic knowledge of running Node scripts.

---

## Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/file-organizer.git
   cd file-organizer
   ```

2. Initialize npm (optional, no dependencies required):
   ```bash
   npm init -y
   ```

---

## Usage
1. **Edit the `basePath` in the script** to point to the folder you want to organize:
   ```js
   const basePath = "D:\\path\\to\\your\\folder";
   ```

2. **Run the script**:
   ```bash
   node index.js
   ```

---

## Example
**Before running:**
```
Clutter/
│── photo.png
│── notes.txt
│── report.pdf
│── script.js
```

**After running:**
```
Clutter/
│── png/
│    └── photo.png
│── txt/
│    └── notes.txt
│── pdf/
│    └── report.pdf
│── script.js
```

---

## Notes
- `.js` and `.json` files are excluded from being moved.
- If a file with the same name already exists in the destination folder, it will be overwritten.
- Ensure you have **write permissions** for the target directory.

---

## License
This project is licensed under the **MIT License** — you are free to modify and use it.
