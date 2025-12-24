# React Auth Flow (Context API + Protected Routes)

A mini React project to understand **authentication**, **Context API**, and **protected routing** using `react-router-dom`.

## 🔑 Key Features

- Global authentication state using Context API
- Login & logout functionality
- Credential validation
- Protected routes using pathless route guards
- Automatic redirects:
  - Login → Profile
  - Logout → Blocked profile access
- Clean separation of concerns (UI, logic, routing)

## 🧠 Concepts Learned

- Why Context API is needed (avoiding prop drilling)
- How authentication state lives at the application level
- Difference between pages, layouts, and route guards
- Pathless routes for logic-only wrappers
- Using `<Outlet />` for nested & protected routing
- Programmatic navigation after state changes

## 🏗️ Project Structure

```text
src/
├── components/   # Reusable UI components
├── pages/        # Application pages
├── context/      # AuthContext (global auth state)
├── routes/       # ProtectedRoute logic
├── layout/       # App layout (Header + Outlet)

```

## 🚦 Auth Flow

- User logs in with credentials
- AuthContext validates credentials
- App updates global auth state
- User is redirected to profile
- Protected routes block unauthenticated access

## ⚠️ Important Notes

- This project uses hardcoded credentials for learning purposes
- No backend or persistence is implemented
- Focus is on **architecture and flow**, not security

## 📌 Why This Project

This project was built to **experience the pain of prop drilling** and understand **why Context API exists**, rather than learning it theoretically.

---

Built for learning and growth 🚀
