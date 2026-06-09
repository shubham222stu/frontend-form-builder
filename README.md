# Form Builder UI

A fully functional, interactive drag-and-drop **Form Builder UI** that allows users to visually construct forms by dragging inputs and components from a palette into a canvas area. Built with **React**, **Vite**, and **Tailwind CSS v4**.

---

## 🚀 Key Features

- **Drag and Drop Interface**: Drag fields from the right panel and drop them anywhere in the dropzone canvas.
- **Dynamic Reordering**: Move placed fields inside the canvas using drag handles to adjust their position.
- **Live Fields Configuration**: Modify labels, placeholders, default values, min/max lengths, choice options, and required statuses in real-time.
- **Form Actions**: Duplicate fields or delete fields with confirmation checks.
- **Live Form Preview**: Toggle "Preview Mode" to fill out and test the form with client-side validation errors.
- **Schema Export**: View, copy, or download the full serialized Form configuration as a JSON file.
- **History Control**: Full undo and redo capabilities (via control buttons or `Ctrl+Z` / `Ctrl+Y`).
- **Data Persistence**: Form designs automatically persist locally using `localStorage`.

---

## 🛠️ Tech Stack & Setup

### Requirements:
- Node.js (v18 or higher)
- npm (v10 or higher)

### Setup & Installation:
1. **Clone/Download the repository** into your workspace directory.
2. **Install all dependencies**:
   ```bash
   npm install
   ```
3. **Run the local server**:
   ```bash
   npm run dev
   ```
   Open the browser at `http://localhost:5173`.

4. **Production Build**:
   ```bash
   npm run build
   ```

---

## 📦 Supported Field Types

- **Inputs**: Text Input, Text Area, Number Input, Email Input, Phone Input, Date Picker, File Upload.
- **Choices**: Dropdown Selector, Radio Buttons, Checkboxes.
- **Location Selector**: State, City, State & City Combined.
- **Layout/Structure**: Section Title, Description text, New Line break, Page Break, Hidden Field.

---

## 📂 Exported Laravel Blade Components

For submission and integration into Laravel projects, see the files located in the [laravel-export](./laravel-export/) directory:
- [laravel-export/README.md](file:///c:/Users/USER/OneDrive/Pictures/Screenshots/assesments/laravel-export/README.md): Detailed Laravel integration steps.
- [laravel-export/FormBuilderController.php](file:///c:/Users/USER/OneDrive/Pictures/Screenshots/assesments/laravel-export/FormBuilderController.php): Dynamic schema validator controller.
- [laravel-export/components/](file:///c:/Users/USER/OneDrive/Pictures/Screenshots/assesments/laravel-export/components/): Blade component files matching form element styles.

---

## ⚙️ Drag-and-Drop Choice Rationale

### Choice: Native HTML5 Drag and Drop API
Instead of pulling in third-party drag-and-drop packages, we implemented native HTML5 events (`draggable="true"`, `onDragStart`, `onDragOver`, etc.).
- **Peer-Dependency Safety**: Native events have absolute compatibility with React 19, whereas external libraries (like `react-beautiful-dnd`) lead to package resolution crashes on install.
- **Visual Feedback**: Directly captures drag-over state on the target elements to add active highlights (e.g. blue borders).
- **Dual Operations**: Easily parses data transfer items to separate "adding fields" from "reordering existing fields".
