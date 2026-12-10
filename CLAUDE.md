# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server with HMR
- `npm run build` — production build
- `npm run preview` — serve the production build
- `npm run lint` — Oxlint (config in `.oxlintrc.json`)

No test framework is set up.

## Architecture

A React 19 todo app in plain JSX (no TypeScript, no React Compiler), built with Vite. It is a React practice project. `README.md` is the unmodified Vite template.

State lives only in `App.jsx`: the `todoItems` array of `{ name, date }`, held in `useState` with no persistence. Data flows down as props and changes flow up through callbacks:

- `App` → `AddTodo` (`onButtonClick`): the callback is the form's raw `onSubmit` handler. The inputs are uncontrolled, and `App` reads and clears them by position (`event.target[0]` is the name, `event.target[1]` is the date), so reordering the form fields in `addTodo.jsx` breaks adding.
- `App` → `TodoItems` → `todoitem` (`deleteButtonClicked`): a todo's `name` is its identity, used both as the React `key` and as the delete filter. Todos with duplicate names collide on keys and are deleted together.

Component filenames in `src/components/` mix casing (`Header.jsx`, `addTodo.jsx`, `todoItems.jsx`, `todoitem.jsx`), so match the existing filename exactly when importing.

## Styling

Bootstrap's CSS is imported globally in `App.jsx`. `src/index.css` and `src/App.css` are leftovers from the Vite template and are not imported anywhere.
