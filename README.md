# Product Manager – Frontend Assignment

A small, clean **React (Vite)** frontend application built as part of the interview assessment for **Grey Scientific Labs**.  
The project implements all the required features including product listing, search, add/edit functionality, pagination, and responsive UI — **without any backend integration**.

---

## 🚀 Live Demo

🔗 **Deployed Application:**  
https://product-manager-olive.vercel.app/

---

## 📋 Assignment Overview

This application fulfills the following interview assignment requirements:

### ✅ Product List Display

- Products displayed in:
  - **List View (Table)**
  - **Card View (Grid)**
- Toggle switch to change between views

### ✅ Search Functionality

- Real-time search by **product name**
- **500ms debounce** implemented for performance

### ✅ Add & Edit Product

- Modal form with fields:
  - Name _(required)_
  - Price _(number, required)_
  - Category _(required)_
  - Stock _(number)_
  - Description _(optional)_
- Inline form validation with error messages
- Product data stored **in memory only (React state)**

### ✅ Pagination

- Pagination controls with page navigation
- Current page indicator
- Disabled states for edge cases

### ✅ UI & UX

- Responsive design (desktop & mobile)
- Clean, user-friendly layout
- Accessible basics (focus states, readable typography)
- Smooth interactions and subtle animations

---

## 🛠 Tech Stack

- **React** (with Vite)
- **JavaScript (ES6+)**
- **HTML5 & CSS3**
- No backend / No APIs
- Deployed on **Vercel**

---

## 📂 Project Structure

src/
│
├── components/
│ ├── ProductList.jsx # Table & Card views
│ ├── ProductForm.jsx # Add/Edit modal with validation
│ ├── Pagination.jsx # Pagination logic & UI
│
├── App.jsx # Main layout and state management
├── styles.css # Styling, responsiveness, UI polish
└── main.jsx

yaml
Copy code

---

## ⚙️ Getting Started (Local Setup)

### 1️⃣ Install dependencies

```bash
npm install
2️⃣ Run development server
bash
Copy code
npm run dev
App will be available at:
http://localhost:5173

📦 Build & Preview (Production)
bash
Copy code
npm run build
npm run preview
Production output directory: dist/

Default Vite configuration

🧠 Key Implementation Notes
State Management: React useState

Search Debounce: Implemented using setTimeout and cleanup in useEffect

No Persistence: Data resets on page refresh (as required)

Validation: Client-side only

Performance: Lightweight, no external UI libraries

✅ Feature Checklist
 List View (Table)

 Card View (Grid)

 View Toggle

 Real-time Search (500ms debounce)

 Add Product

 Edit Product

 Form Validation

 In-memory Data Storage

 Pagination

 Responsive UI

 Clean & Accessible Design

📤 Submission Details
As per instructions, the following are submitted:

✅ GitHub Repository: https://github.com/heypriyak/Product_Manager

✅ Deployed Link: https://product-manager-olive.vercel.app/

👤 Author
Priya Kumari
Frontend / Full-Stack Developer
GitHub: https://github.com/heypriyak
LinkedIn: https://www.linkedin.com/in/priya-kumari-798b50282/

```
