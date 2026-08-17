# 📝 DevNotes - Express & EJS Notes Application

![NodeJS](https://img.shields.io/badge/Node.js-v18%2B-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-5.x-000000?style=for-the-badge&logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-Templates-B75B00?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)

> A modern, responsive, dark-themed Notes and Task Management web application built with **Node.js**, **Express.js**, **EJS templating**, and **Tailwind CSS**. Data is persisted locally using JSON file storage.

---

## ✨ Features

- 📌 **Create Notes**: Add new tasks or notes with a title and detailed content.
- 📋 **View Notes Grid**: Clean layout showcasing all created notes with interactive card animations.
- 🔍 **Read Mode**: Dedicated view page for full note details.
- ✏️ **Edit & Update**: Modify title and details of existing notes with automatic slug re-generation.
- 🗑️ **Delete Notes**: Instant removal of tasks from persistent storage.
- 🎨 **Modern Dark UI**: Designed with Tailwind CSS featuring slate tones, teal accents, and sleek hover effects.
- 💾 **File-Based Persistence**: Saves all notes to local JSON file storage (`./files/data.json`).

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend Runtime** | Node.js (ES Modules) |
| **Server Framework** | Express.js (v5) |
| **Templating Engine** | EJS (Embedded JavaScript) |
| **Styling** | Tailwind CSS v4 |
| **Data Storage** | JSON File System (`fs` module) |

---

## 📂 Project Structure

```text
Notes App using backend/
├── files/
│   └── data.json         # Local JSON storage for notes
├── views/
│   ├── index.ejs         # Main dashboard with task list & creation form
│   ├── edit.ejs          # Form for editing existing notes
│   └── show.ejs          # Full detail view for a specific note
├── index.js              # Server logic & Express routes
├── LICENSE               # Open-source ISC License file
├── package.json          # Dependencies & npm scripts
└── README.md             # Project documentation
```

---

## 🚀 Getting Started

Follow these steps to get a local copy up and running.

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (Package Manager)

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/ashutosht0210/notes-app-express-ejs.git
   cd notes-app-express-ejs
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Server**
   ```bash
   node index.js
   ```

4. **Access in Browser**
   Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 🔗 API Routes

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Renders main page listing all notes and the creation form |
| `GET` | `/file/:path` | Renders detailed view for a single note |
| `GET` | `/edit/:path` | Renders edit form for a single note |
| `GET` | `/delete/:path` | Deletes note and redirects to `/` |
| `POST` | `/create` | Saves a new note to `data.json` |
| `POST` | `/editSubmit` | Updates existing note details in `data.json` |

---

## 📄 License

This project is licensed under the [ISC License](LICENSE).
