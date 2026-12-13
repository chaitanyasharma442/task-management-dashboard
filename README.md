# Task Management Dashboard (TaskFlow)

## 1. Project Overview
A modular, component-based Task Management Dashboard built with **React**, **JavaScript**, **React Router**, **Context API + `useReducer`** for global state, **React Hook Form** (controlled inputs via `Controller`), and **Zod** for schema-based validation and `localStorage` integrity checks. Users can create, view, edit, prioritise, track, search, filter, sort, and delete tasks across dedicated routes with full desktop/mobile responsiveness and keyboard accessibility.

## 2. Installation and Startup Instructions
### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Local Setup
```bash
git clone <your-public-repo-url>
cd task-management-dashboard
npm install
npm run dev
```
Open the URL shown in your terminal (default: `http://localhost:5173`).

### Testing & Production Build
```bash
npm test          # Run automated Vitest + React Testing Library test suite
npm run build     # Build optimised production bundle in dist/
npm run preview   # Preview production build locally
```

## 3. Features Completed
### Core Requirements
- **Display Tasks:** Responsive card grid displaying Title, Description, colour-coded Status (`To Do`, `In Progress`, `Completed`), Priority (`Low`, `Medium`, `High`), creation date, and unique ID (`crypto.randomUUID()`).
- **Create Task (`/tasks/new`):** Opens in a modal over the Dashboard. Built with React Hook Form (`Controller` controlled inputs) and Zod (`zodResolver`). Enforces required Title (3–100 chars after trimming), optional Description (max 500 chars), default Status (`To Do`), and default Priority (`Medium`). Displays inline validation messages near fields and clears the form after submission.
- **Task Details (`/tasks/:id`):** Opens in a modal over the Dashboard, with status and priority, task description, creation date, quick status update, and task ID.
- **Update & Delete Tasks:** Edit Title, Description, Status, and Priority on `/tasks/:id/edit` using the shared `TaskForm`; quick inline status switching on Dashboard cards and the task details modal; accessible confirmation modal (`ConfirmDeleteModal`) before deletion.
- **Search & Filter:** Case-insensitive title search combined with Status (`All`, `To Do`, `In Progress`, `Completed`) and Priority (`All`, `Low`, `Medium`, `High`) filters using AND logic, persisted in global state across route navigation.
- **Summary Counts:** Displays Total, To Do, In Progress, and Completed counts calculated from all stored tasks regardless of active search/filters.
- **Local Persistence:** Automatically syncs tasks with browser `localStorage` and works seamlessly with zero stored tasks.
- **Empty States:** Distinct empty states for "No tasks created yet" and "No matching tasks found" (with quick filter reset).
- **Accessibility & Responsiveness:** Keyboard-accessible forms, focus rings, ARIA labels/alerts, keyboard-dismissible modals, and mobile/desktop responsive grid breakpoints.

### Architecture & Optional Enhancements
- **Client-Side Routing (`react-router-dom`):** Routes for Dashboard (`/`), Create Task modal (`/tasks/new`), Task Details modal (`/tasks/:id`), Edit Task (`/tasks/:id/edit`), and 404 fallback (`*`), plus SPA redirect configs (`vercel.json` and `public/_redirects`).
- **Global State Management:** React Context API + `useReducer` (`TaskContext` + `taskReducer`) exposed through the custom `useTasks()` hook with strict immutable state transitions.
- **Sorting:** Sort tasks by creation date (Newest/Oldest) or priority (High to Low / Low to High).
- **Corrupted Storage Recovery:** Validates every `localStorage` record against a Zod schema (`storedTaskSchema`), skipping invalid items or resetting corrupted JSON gracefully with a dismissible warning banner.
- **Automated Tests:** Interaction tests using Vitest, React Testing Library, and `MemoryRouter`.

## 4. Known Issues or Incomplete Requirements
- All core requirements and optional enhancements (routing, global state, Zod + React Hook Form, sorting, corrupted storage handling, automated tests) are complete.
- Persistence relies on browser `localStorage` (no backend required), so tasks are scoped to the local browser profile.

## 5. Component and State Structure
### Directory Architecture
- `src/context/` — `TaskContext.jsx` and `taskReducer.js` hold global application state (`tasks`, `storageWarning`, `searchQuery`, `statusFilter`, `priorityFilter`, `sortBy`) and derive memoised `summary` and `filteredTasks`.
- `src/hooks/useTasks.js` — Typed consumer hook for reading and updating global task state.
- `src/schemas/taskSchema.js` — Zod schemas (`taskFormSchema` for React Hook Form validation; `storedTaskSchema` for `localStorage` sanitisation).
- `src/routes/AppRoutes.jsx` — Declarative React Router route definitions wrapped inside `AppLayout`.
- `src/pages/` — Route-level container pages (`DashboardPage`, `CreateTaskPage`, `EditTaskPage`, `TaskDetailPage`, `NotFoundPage`).
- `src/components/`:
  - `layout/` — `AppLayout`, `Navbar`
  - `tasks/` — `SummaryBar`, `FilterBar`, `TaskForm`, `TaskList`, `TaskCard`
  - `common/` — `Badge`, `EmptyState`, `WarningBanner`, `ConfirmDeleteModal`

### Data Flow
All state mutations dispatch immutable actions to `taskReducer`. `TaskProvider` synchronises `state.tasks` to `localStorage` via `useEffect`, while `SummaryBar` reads global counts derived strictly from the full `tasks` array before search/filter criteria are applied.

## 6. Verification Steps
1. Executed `npm test` to verify all 6 automated test scenarios pass (initial empty state, Zod/RHF validation rules, task creation/form reset/localStorage reload persistence, combined search + filter + invariant summary counts, edit/inline status/delete confirmation flow, and corrupted `localStorage` recovery).
2. Verified keyboard-only navigation (`Tab`, `Enter`, `Space`, `Escape`) across routes, forms, dropdowns, and delete confirmation dialogs.
3. Tested responsive views at desktop (`1440px`), tablet (`768px`), and mobile (`375px`) widths in browser DevTools.
4. Verified data persistence across page refreshes and verified graceful warning banner recovery after injecting malformed JSON into `localStorage`.

## 7. Approximate Time Spent
Approximately 5–6 hours (architecture design, Context + Reducer global store, React Router pages, React Hook Form + Zod integration, responsive CSS, automated test suite, and README documentation).

## 8. External Code or AI Assistance Used
- Official documentation for React, React Router, React Hook Form, Zod, Vite, and Vitest.
- AI assistance (Gemini) was used to scaffold the modular folder structure, Zod validation schemas, accessibility attributes, and Vitest test cases. All generated code was reviewed, verified, and understood thoroughly.

## Screenshots
### Desktop View<img width="1886" height="887" alt="image" src="https://github.com/user-attachments/assets/67747d3a-6169-4ed8-b35c-a604639ca4cf" />


### Mobile View
<img width="1059" height="2223" alt="mobile png" src="https://github.com/user-attachments/assets/6750c350-2ce8-489c-9a1a-d98de89a3af0" />

