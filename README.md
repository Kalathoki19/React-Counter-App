# Counter App

A React counter application built with Vite for a web development internship task.

## Features
- Increment and decrement with a minimum value of zero.
- Red for 0–5, black for 6–14, and green for 15 and above.
- Select step size: 1, 5, or 10.
- Reset to zero with a short animation.

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Production build
```bash
npm run build
```

## Project structure
- `src/App.jsx`: Main application
- `src/components/Counter.jsx`: Counter state and logic
- `src/App.css`: Styling and reset animation
- `src/main.jsx`: React entry point
