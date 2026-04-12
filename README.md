<div align="center">

<br />

```
 ██████╗ ██████╗ ███╗   ██╗████████╗ █████╗  ██████╗████████╗
██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██╔════╝╚══██╔══╝
██║     ██║   ██║██╔██╗ ██║   ██║   ███████║██║        ██║   
██║     ██║   ██║██║╚██╗██║   ██║   ██╔══██║██║        ██║   
╚██████╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║╚██████╗   ██║   
 ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝   ╚═╝  
        ███╗   ███╗ █████╗ ███╗   ██╗ █████╗  ██████╗ ███████╗██████╗ 
        ████╗ ████║██╔══██╗████╗  ██║██╔══██╗██╔════╝ ██╔════╝██╔══██╗
        ██╔████╔██║███████║██╔██╗ ██║███████║██║  ███╗█████╗  ██████╔╝
        ██║╚██╔╝██║██╔══██║██║╚██╗██║██╔══██║██║   ██║██╔══╝  ██╔══██╗
        ██║ ╚═╝ ██║██║  ██║██║ ╚████║██║  ██║╚██████╔╝███████╗██║  ██║
        ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═╝
```

### A modern, full-stack contact management application built with React & JSON Server

<br />

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Semantic UI](https://img.shields.io/badge/Semantic_UI-React-35BDB2?style=for-the-badge&logo=semanticweb&logoColor=white)
![JSON Server](https://img.shields.io/badge/JSON_Server-REST_API-4CAF50?style=for-the-badge&logo=json&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-HTTP-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)

<br />

[✨ Features](#-features) · [🚀 Quick Start](#-quick-start) · [📁 Project Structure](#-project-structure) · [🛠 Tech Stack](#-tech-stack) · [📸 Screenshots](#-screenshots) · [🤝 Contributing](#-contributing)

<br />

</div>

---

## 📖 Overview

**Contact Manager** is a sleek, full-stack CRUD application that lets you manage your personal or professional contacts with a clean, modern interface. Built with React on the frontend and JSON Server as a lightweight REST API backend, it demonstrates real-world patterns like async data fetching, client-side routing, component-driven architecture, and responsive UI design.

> 💡 Designed with modern SaaS UI/UX principles — minimal clutter, intuitive actions, strong visual hierarchy, and smooth micro-interactions.

---

## ✨ Features

| Feature | Description |
|---|---|
| ➕ **Add Contacts** | Create new contacts with name and email via a clean, focused form |
| ✏️ **Edit Contacts** | Update contact details inline with pre-filled forms |
| 🗑️ **Delete Contacts** | Remove contacts instantly with a single click |
| 🔍 **Live Search** | Instant filtering as you type — no button click needed |
| 📋 **Contact Details** | Dedicated detail page for each contact |
| 🎨 **Dynamic Avatars** | Auto-generated color-coded initials avatars |
| 📭 **Empty States** | Helpful UI when no contacts exist or no results found |
| 💾 **Persistent Storage** | Data persisted via JSON Server REST API |
| 📱 **Responsive Design** | Adapts cleanly across desktop and mobile screens |
| ⚡ **Micro-interactions** | Hover effects, transitions, and smooth animations throughout |

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **React 18** | Component-based UI library |
| **React Router v6** | Client-side navigation & routing |
| **Semantic UI React** | Base UI component framework |
| **Axios** | HTTP client for API requests |
| **uuid** | Unique ID generation for contacts |
| **Inline CSS** | Custom styling and micro-interactions |

### Backend
| Technology | Purpose |
|---|---|
| **JSON Server** | Lightweight fake REST API |
| **db.json** | Local data persistence file |

---

## 📁 Project Structure

```
CONTACT_APPLICATION/
│
├── 📂 new-react/                        # ⚛️  React Frontend
│   ├── 📂 public/
│   │   └── index.html
│   │
│   ├── 📂 src/
│   │   ├── 📂 api/
│   │   │   └── contact.js               # Axios base instance (baseURL: localhost:3001)
│   │   │
│   │   ├── 📂 components/
│   │   │   ├── Header.jsx               # Top navigation bar
│   │   │   ├── ContactList.jsx          # Main list view with live search
│   │   │   ├── ContactCard.jsx          # Individual contact card
│   │   │   ├── ContactDetails.jsx       # Single contact detail page
│   │   │   ├── AddContact.jsx           # Add new contact form
│   │   │   └── EditContact.jsx          # Edit existing contact form
│   │   │
│   │   ├── 📂 images/
│   │   │   └── contactImage.png
│   │   │
│   │   └── App.js                       # Root — state, routing, API calls
│   │
│   ├── package.json
│   └── .gitignore
│
├── 📂 server-file/
│   └── 📂 json-server/                  # 🗄️  Backend (JSON Server)
│       ├── db.json                      # Contacts database (persisted data)
│       ├── package.json
│       └── package-lock.json
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:

- **Node.js** `v16+`
- **npm** or **yarn**

---

### 1. Clone the Repository

```bash
git clone https://github.com/devukrishnank2025/CONTACT_APPLICATION.git
cd CONTACT_APPLICATION
```

---

### 2. Setup & Run the JSON Server (Backend)

The backend lives in its own folder — `server-file/json-server/`.

```bash
# Navigate to the JSON Server folder
cd server-file/json-server

# Install JSON Server dependencies
npm install

# Start the JSON Server
npx json-server --watch db.json --port 3001
```

Your REST API will be live at:

```
http://localhost:3001/contacts
```

> ✅ Keep this terminal running. JSON Server acts as your live backend.

---

### 3. Setup & Run the React App (Frontend)

Open a **new terminal** from the project root:

```bash
# Navigate to the React app folder
cd new-react

# Install React dependencies
npm install

# Start the development server
npm start
```

Open your browser and visit:

```
http://localhost:3000
```

> ⚠️ **Both terminals must be running at the same time** — JSON Server on port `3001` and React on port `3000`.

---

## 🔌 API Reference

The app communicates with JSON Server at `http://localhost:3001`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/contacts` | Fetch all contacts |
| `POST` | `/contacts` | Create a new contact |
| `PUT` | `/contacts/:id` | Update a contact by ID |
| `DELETE` | `/contacts/:id` | Delete a contact by ID |

### `db.json` — Your Live Database

Located at `server-file/json-server/db.json`, this file is the single source of truth for all contact data. JSON Server watches it in real time — every `POST`, `PUT`, and `DELETE` request automatically updates this file.

```json
{
  "contacts": [
    {
      "id": "id1",
      "name": "Arjun Nair",
      "email": "arjun1@gmail.com"
    },
    {
      "id": "id2",
      "name": "Rahul Kumar",
      "email": "rahul2@gmail.com"
    },
    {
      "id": "id3",
      "name": "Anjali Menon",
      "email": "anjali3@gmail.com"
    },
    {
      "id": "id4",
      "name": "Sneha R",
      "email": "sneha4@gmail.com"
    }
  ]
}
```

---

## 🗄️ JSON Server — Deep Dive

JSON Server is the backbone of this app's backend. It turns the `db.json` file into a fully functional REST API with **zero configuration**.

### What is JSON Server?

> JSON Server gives you a complete fake REST API with no coding required — in less than 30 seconds.

It's perfect for frontend development and prototyping. The app reads and writes all contact data through it, just like a real backend.

### How it's wired up

The Axios base instance in `src/api/contact.js` points to JSON Server:

```javascript
import axios from 'axios';

export default axios.create({
  baseURL: 'http://localhost:3001',
});
```

Every API call in `App.js` (`GET`, `POST`, `PUT`, `DELETE`) flows through this instance.

### Starting JSON Server

```bash
cd server-file/json-server
npx json-server --watch db.json --port 3001
```

When running, you'll see:

```
\{^_^}/ hi!

Loading db.json
Done

Resources
http://localhost:3001/contacts

Home
http://localhost:3001

Type s + enter at any time to create a snapshot of the database
```

### JSON Server Routes in this App

| HTTP Method | URL | What happens in `db.json` |
|---|---|---|
| `GET` | `http://localhost:3001/contacts` | Returns the full contacts array |
| `POST` | `http://localhost:3001/contacts` | Appends a new contact object |
| `PUT` | `http://localhost:3001/contacts/:id` | Replaces the matching contact |
| `DELETE` | `http://localhost:3001/contacts/:id` | Removes the matching contact |

### Data Persistence

Unlike `localStorage`, JSON Server writes changes **directly to `db.json` on disk**. This means your contacts survive browser refreshes, tab closes, and even app restarts — as long as JSON Server is running.

### Running Both Servers Side-by-Side

You need **two terminals open simultaneously**:

| Terminal | Directory | Command | Port |
|---|---|---|---|
| Terminal 1 | `server-file/json-server` | `npx json-server --watch db.json --port 3001` | `3001` |
| Terminal 2 | `new-react` | `npm start` | `3000` |

> 💡 **Tip:** Use VS Code's split terminal (`Ctrl + Shift + 5`) to run both side by side.

---

## 🗺️ App Routing

| Route | Component | Description |
|---|---|---|
| `/` | `ContactList` | Home — lists all contacts |
| `/add` | `AddContact` | Form to add a new contact |
| `/contact/:id` | `ContactDetails` | View a single contact's details |
| `/edit/:id` | `EditContact` | Form to edit an existing contact |

---

## 🎨 UI/UX Design Principles

This project was redesigned with a strong focus on modern SaaS design standards:

- **Visual Hierarchy** — Contact name is the primary element; email is secondary and muted
- **Card-Based Layout** — Each contact lives in its own rounded card with depth via shadow
- **Progressive Disclosure** — Edit/Delete actions reveal only on hover to reduce clutter
- **Consistent Color System** — Blue/Indigo primary palette with slate text and gray surfaces
- **Micro-interactions** — Cards lift on hover (`translateY`), inputs glow on focus, buttons animate on press
- **Empty States** — Helpful, friendly messages guide the user when no contacts exist
- **Dynamic Avatars** — No image dependency; initials are rendered with consistent color mapping

---

## 📸 Screenshots

> _Replace the placeholders below with actual screenshots of your running app._

| Contact List | Add Contact |
|---|---|
| ![Contact List](https://via.placeholder.com/480x300?text=Contact+List) | ![Add Contact](https://via.placeholder.com/480x300?text=Add+Contact) |

| Edit Contact | Contact Details |
|---|---|
| ![Edit Contact](https://via.placeholder.com/480x300?text=Edit+Contact) | ![Contact Details](https://via.placeholder.com/480x300?text=Contact+Details) |

---

## ⚙️ Available Scripts

### React App (`new-react/`)

| Script | Description |
|---|---|
| `npm start` | Runs the React app in development mode at `localhost:3000` |
| `npm run build` | Builds the app for production into the `build/` folder |
| `npm test` | Launches the test runner in interactive watch mode |

### JSON Server (`server-file/json-server/`)

| Script | Description |
|---|---|
| `npx json-server --watch db.json --port 3001` | Starts the REST API at `localhost:3001` |
| `npx json-server --watch db.json --port 3001 --delay 500` | Starts with artificial delay (simulates real network latency) |

---

## 🔮 Future Improvements

- [ ] 🔐 Authentication — Login/signup with JWT
- [ ] 📷 Profile Photos — Upload real contact avatars
- [ ] 🏷️ Tags & Groups — Categorize contacts into groups
- [ ] 📤 Export Contacts — Download as CSV or vCard
- [ ] 🌙 Dark Mode — Full dark theme toggle
- [ ] 📱 PWA Support — Installable on mobile devices
- [ ] 🔎 Advanced Filters — Filter by name, email, or date added

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

```bash
# 1. Fork the repository
# 2. Create your feature branch
git checkout -b feature/your-feature-name

# 3. Commit your changes
git commit -m "feat: add your feature description"

# 4. Push to the branch
git push origin feature/your-feature-name

# 5. Open a Pull Request
```

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ❤️ using React & JSON Server

⭐ **Star this repo if you found it helpful!** ⭐

</div>