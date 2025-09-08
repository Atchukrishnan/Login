# Login App

A simple full-stack login/signup application using React (frontend) and Vercel serverless functions (backend).

## Features
- User signup and login
- React frontend with Tailwind CSS
- Serverless backend API (login, signup)
- Ready for Vercel deployment

## Folder Structure
```
frontend/
  ├── src/
  │   ├── components/
  │   │   ├── Login.jsx
  │   │   ├── Signup.jsx
  │   │   └── Success.jsx
  │   ├── App.js
  │   └── ...
  ├── api/
  │   ├── login.js
  │   └── signup.js
  ├── public/
  ├── package.json
  └── ...
backend/ (legacy, not used in Vercel deployment)
```

## How It Works
- The React app calls `/api/login` and `/api/signup` endpoints.
- The backend logic is implemented as serverless functions in `frontend/api/`.
- All state is in-memory (no database).

## Local Development
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```
3. The app runs at `http://localhost:3000`.

## Deployment (Vercel)
1. Push your code to GitHub.
2. Go to [Vercel](https://vercel.com), import your repo, and set the project root to `frontend`.
3. Deploy. Vercel will auto-detect React and the `/api` serverless functions.
4. Your app will be live at your Vercel URL.

## Notes
- For production, use a real database and authentication.
- The `backend/` folder is not used in Vercel deployment.

---

Made with ❤️ using React and Vercel.
