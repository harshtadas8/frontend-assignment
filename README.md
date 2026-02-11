# React Product Table (Infinite Scroll)

A responsive, lightweight React application that fetches product data from an API and displays it in an interactive table. The project focuses on performance (infinite scroll) and mobile responsiveness (sticky columns) without using any third-party UI libraries.

## 🚀 Live Demo
**[frontend-assignment-seven-pearl.vercel.app](https://frontend-assignment-seven-pearl.vercel.app/)**

## ✨ Features
* **Infinite Scrolling:** Automatically loads more products as you scroll down, using the `IntersectionObserver` API for performance.
* **Responsive Design:** The table supports horizontal scrolling on mobile devices while keeping the "Title" column sticky (fixed) for better readability.
* **Editable Titles:** Users can click and edit product titles directly in the table (local state update).
* **Zero Dependencies:** Built with pure CSS and React—no Bootstrap, Tailwind, or Material UI.
* **Dark Aesthetic:** Uses a custom "Deep Slate" color palette for a modern, professional look.

## 🛠️ Tech Stack
* **Framework:** React.js (Vite)
* **Styling:** CSS3 (Custom Grid & Flexbox)
* **API:** [DummyJSON](https://dummyjson.com/)
* **Hosting:** Vercel

## 📦 Installation & Run Locally

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/harshtadas8/frontend-assignment.git](https://github.com/harshtadas8/frontend-assignment.git)
    ```

2.  **Navigate to the project folder:**
    ```bash
    cd frontend-assignment
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```

5.  Open `http://localhost:5173` in your browser.

## 📂 Project Structure
```text
├── src
│   ├── components
│   │   ├── Row.jsx       # Individual table row (handles editing)
│   │   └── Table.jsx     # Table container (handles scrolling)
│   ├── App.jsx           # Main logic (API fetching & State)
│   ├── App.css           # Global styling & Responsive logic
│   └── main.jsx          # React entry point
└── README.md
