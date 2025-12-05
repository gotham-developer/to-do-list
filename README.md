# To-Do List

A clean, responsive, and mobile-first **To-Do List** application built with **Vite**, **React**, and **Bootstrap**.  
The application provides a modern Material-inspired UI with task creation, editing, completion tracking, and persistent storage using the browser.

## Features

- Add, edit, delete, and complete tasks  
- Priority selection and optional due date  
- Search functionality  
- Filter by **All**, **Active**, **Completed**  
- Sort tasks by **Newest** or **Oldest**  
- “Mark all complete” and “Clear completed” actions  
- Fully responsive, mobile-app-like interface  
- LocalStorage-based persistence across browser sessions  
- Clean component architecture:
  - `TodoApp`
  - `TodoInput`
  - `TodoToolbar`
  - `TodoList`
  - `TodoItem`
  - `storage.js` utility for persistence

## Technology Stack

- **React** (Vite + JSX)  
- **Bootstrap 5** for responsive layout and UI utilities  
- **JavaScript (ES Modules)**  
- **LocalStorage** for persistent data

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173/
```

## Build for Production

```bash
npm run build
```

The production-ready output will be generated inside the `dist` folder.

## Folder Structure

```
src/
  components/
    TodoApp.jsx
    TodoInput.jsx
    TodoToolbar.jsx
    TodoList.jsx
    TodoItem.jsx
  utils/
    storage.js
  App.jsx
  main.jsx
```

This structure separates presentation, logic, and persistence, ensuring long-term maintainability and scalability.

## Data Persistence

The application uses the browser’s **localStorage** to store user tasks.  
Data remains persistent across sessions and will only reset if the user clears browser storage or accesses the application from a new device.

## Customization

You can modify UI layout, colors, spacing, or component behavior directly in the `components/` and `utils/` directories.  
Bootstrap utility classes keep styling simple and consistent.

## License

This project is open for personal and educational use.  
Feel free to modify and adapt it as required.
