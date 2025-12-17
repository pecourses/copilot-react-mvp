# Feedback Dashboard MVP

Minimal React + Vite app for collecting and managing user feedback (MVP).

Quick start

1. Install deps:

```bash
npm install
```

2. Run json-server (serves `/feedbacks` on port 3001):

```bash
npm run server
```

3. In another terminal, run the dev server:

```bash
npm run dev
```

Features

- Create feedback via the Formik + Yup form at `/feedbacks/new`.
- List feedbacks at `/feedbacks` with sort and high-rating filter.
- Details page at `/feedbacks/:id` shows email and message.
- Motivational quote in the header fetched from `https://dummyjson.com/quotes/random` and updates on route change.

Notes

- The frontend expects `json-server` running at `http://localhost:3001`.
- To populate more sample data, edit `db.json`.
