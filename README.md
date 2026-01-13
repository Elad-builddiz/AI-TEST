# Daily Task Manager

A simple, personal, one-screen daily task manager built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## Features

- **Quick Task Addition**: Add tasks with priority, deadline, and category in seconds
- **Three Task Sections**:
  - **Today**: All tasks due today, sorted by priority
  - **Upcoming**: Future tasks grouped by date
  - **Inbox**: Tasks without deadlines
- **Task Management**: Edit, delete, complete, and postpone tasks
- **Categories**: Create and manage task categories on the fly
- **Statistics**: View 7-day charts for tasks created and completed
- **Local Storage**: All data persists in your browser's local storage
- **Fully Responsive**: Works seamlessly on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Usage

### Adding a Task

1. Enter the task title in the quick add form
2. Select priority (Low, Medium, High)
3. Choose a deadline (defaults to today)
4. Optionally select or create a category
5. Press Enter or click "Add Task"

### Managing Tasks

- **Complete**: Click the checkbox to mark a task as done
- **Edit**: Click the pencil icon to edit task details
- **Postpone**: Click the calendar icon to move a task to tomorrow
- **Delete**: Click the trash icon to delete a task

### Categories

- Select an existing category from the dropdown
- Click "Add new category" to create one inline
- Categories are automatically saved and available for future tasks

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Recharts** - Chart visualization
- **date-fns** - Date manipulation
- **Local Storage** - Data persistence

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── header.tsx          # Header with date and stats
│   ├── quick-add-task.tsx  # Quick task form
│   ├── task-list.tsx       # Task list container
│   ├── task-section.tsx    # Individual task section
│   ├── task-item.tsx        # Task card component
│   ├── edit-task-dialog.tsx # Edit task modal
│   ├── stats-panel.tsx     # Statistics panel
│   └── category-select.tsx # Category dropdown
└── lib/
    ├── types.ts            # TypeScript types
    ├── storage.ts          # Local storage utilities
    ├── utils.ts            # Helper functions
    └── hooks/
        ├── use-tasks.ts    # Task management hook
        └── use-categories.ts # Category management hook
```

## Data Storage

All data is stored locally in your browser's localStorage:
- Tasks: `localStorage.getItem("tasks")`
- Categories: `localStorage.getItem("categories")`

Data persists across browser sessions but is specific to each browser/device.

## Future Enhancements

- Dark mode toggle
- Keyboard shortcuts
- Recurring tasks
- Cloud sync
- Notifications/reminders

## License

MIT
