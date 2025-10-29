# Micro-Frontend Architecture Assignment

## Overview

This project demonstrates a **Micro-Frontend Architecture** using **Webpack Module Federation**. It consists of a **Host Application** and multiple **Micro-Frontends**:  

- **Host Application**  
  - Serves as the wrapper for all micro-frontends.  
  - Manages the **Design System** and shared components (like `Button`).  

- **Chat Micro-Frontend (`ChatApp`)**  
  - A standalone chat application.  
  - Supports sending messages and dynamic UI updates.  

- **Email Micro-Frontend (`EmailApp`)**  
  - A standalone email application.  
  - Supports composing and sending emails.  
  - Displays email list with sender, subject, and timestamp.  

---

## Features

### Shared Design System
- `Button` component is defined in the **Host Application** and used across Chat and Email apps.
- Ensures consistent styling across micro-frontends.

### Functional Chat
- Send and display messages dynamically.
- Auto-scrolls to newest messages.
- Uses shared `Button` from Host.

### Functional Email
- Compose emails with To, Subject, and Message fields.
- Send emails and display them in a scrollable list.
- Uses shared `Button` from Host.

### Micro-Frontend Architecture
- Each micro-frontend is independently built and deployed.
- Host app dynamically imports remote modules using **Module Federation**.
- Shared dependencies like `React` and `ReactDOM` are singletons.

---

## Architecture

Host Application
│
├─ src/design-system/Button.jsx (Shared component)
├─ src/index.js
├─ src/App.jsx (Loads ChatApp and EmailApp)
├─ webpack.config.js (Module Federation config)
└─ public/index.html

Micro-Frontends
│
├─ ChatApp
│ ├─ src/App.jsx
│ ├─ src/styles.css
│ └─ webpack.config.js
│
├─ EmailApp
│ ├─ src/App.jsx
│ ├─ src/styles.css
│ └─ webpack.config.js


---

## Tools & Frameworks Used

- **React**: Frontend UI library.  
- **Webpack 5**: Bundler with Module Federation.  
- **Babel**: Transpiling modern JavaScript and JSX.  
- **CSS / CSS Modules**: Component styling.  

---

## Setup & Run

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd <repo-folder>


2. Install Dependencies
# Host app
cd host-app
npm install

# Chat micro-frontend
cd ../chat-app
npm install

# Email micro-frontend
cd ../email-app
npm install

3. Run Applications

Host App (port 3000)

cd host-app
npm start


Chat Micro-Frontend (port 3001)

cd chat-app
npm start


Email Micro-Frontend (port 3002)

cd email-app
npm start


Open http://localhost:3000 to see the host app loading both Chat and Email micro-frontends