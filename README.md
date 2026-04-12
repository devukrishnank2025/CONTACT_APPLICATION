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
contact-manager/
│
├── 📂 public/
│   └── index.html
│
├── 📂 src/
│   ├── 📂 api/
│   │   └── contact.js          # Axios base instance
│   │
│   ├── 📂 components/
│   │   ├── Header.jsx           # Top navigation bar
│   │   ├── ContactList.jsx      # Main list view with search
│   │   ├── ContactCard.jsx      # Individual contact row/card
│   │   ├── ContactDetails.jsx   # Single contact detail page
│   │   ├── AddContact.jsx       # Add new contact form
│   │   └── EditContact.jsx      # Edit existing contact form
│   │
│   ├── 📂 images/
│   │   └── contactImage.png
│   │
│   └── App.js                   # Root component, state & routing
│
├── db.json                      # JSON Server database
├── package.json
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
git clone https://github.com/your-username/contact-manager.git
cd contact-manager
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start JSON Server (Backend)

Open a **new terminal** and run:

```bash
npx json-server --watch db.json --port 3001
```

Your REST API will be live at:

```
http://localhost:3001/contacts
```

### 4. Start the React App (Frontend)

In your **original terminal**:

```bash
npm start
```

Open your browser and visit:

```
http://localhost:3000
```

> ⚠️ Make sure **both** the React app and JSON Server are running simultaneously.

---

## 🔌 API Reference

The app communicates with JSON Server at `http://localhost:3001`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/contacts` | Fetch all contacts |
| `POST` | `/contacts` | Create a new contact |
| `PUT` | `/contacts/:id` | Update a contact by ID |
| `DELETE` | `/contacts/:id` | Delete a contact by ID |

### Sample `db.json`

```json
{
  "contacts": [
    {
      "id": "a1b2c3d4",
      "name": "Jane Doe",
      "email": "jane.doe@example.com"
    },
    {
      "id": "e5f6g7h8",
      "name": "John Smith",
      "email": "john.smith@example.com"
    }
  ]
}
```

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

| Script | Description |
|---|---|
| `npm start` | Runs the app in development mode |
| `npm run build` | Builds the app for production |
| `npm test` | Launches the test runner |
| `npx json-server --watch db.json --port 3001` | Starts the JSON Server backend |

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