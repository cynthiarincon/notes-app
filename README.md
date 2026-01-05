# ✉✎ Notes App ✎✉

A command-line note-taking application built with Node.js that allows users to create, read, update, and delete notes stored locally in JSON format.

## Features

- **Add** notes with a title and body
- **Remove** individual notes by title
- **Remove all** notes at once
- **List** all note titles
- **Read** the full content of a specific note
- **Edit** existing notes
- Color-coded terminal output for better readability
- Data persistence using JSON storage

## Technologies Used

- **Node.js** - JavaScript runtime
- **Yargs** - Command-line argument parsing
- **Chalk** - Terminal styling and colors
- **File System (fs)** - JSON data storage

## Installation

1. Clone the repository:
```bash
git clone https://github.com/cynthiarincon/notes-app.git
cd notes-app
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Add a note
```bash
node app.js add --title="Meeting Notes" --body="Discuss project timeline"
```

### List all notes
```bash
node app.js list
```

### Read a note
```bash
node app.js read --title="Meeting Notes"
```

### Edit a note
```bash
node app.js edit --title="Meeting Notes" --body="Updated meeting details"
```

### Remove a note
```bash
node app.js remove --title="Meeting Notes"
```

### Remove all notes
```bash
node app.js remove-all
```

## Author

**Cynthia Rincon**

---

A lightweight command-line tool for efficient note management and organization.
