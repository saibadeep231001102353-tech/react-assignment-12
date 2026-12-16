# 🛒 Assignment 12: NovaStore — Redux Toolkit E-Commerce Application

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20Website-success?style=for-the-badge&logo=githubpages&logoColor=white)](https://saibadeep231001102353-tech.github.io/react-assignment-12/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-blue?style=for-the-badge&logo=github)](https://github.com/saibadeep231001102353-tech/react-assignment-12)

> ### 🌐 Live Application URL:
> **👉 [https://saibadeep231001102353-tech.github.io/react-assignment-12/](https://saibadeep231001102353-tech.github.io/react-assignment-12/)**
>
> 👨‍🎓 **Submitted by:** Saibadeep Mullick  
> 🆔 **Roll Number:** 231001102353  
> 📌 **Assignment:** Enterprise State Management with Redux Toolkit, Async Thunks & Testing

---

## 📌 Redux Toolkit Architecture & Features

- **`configureStore()` & Custom Middleware**: Centralized store with custom `analyticsMiddleware` logging every dispatched action in a live UI inspector drawer.
- **`createEntityAdapter()` & `createAsyncThunk()`**: Fetches normalized product catalog from Fake Store API with graceful offline fallback, loading spinners, and simulated failure recovery.
- **Memoized Selectors (`createSelector`)**: Derives filtered/sorted catalog lists plus subtotal, coupon discounts (`SAVE10`, `STUDENT15`, `NOVA20`), 18% GST tax, and final checkout total.
- **Protected Routes & Checkout**: Simulated authentication (`HashRouter` + `ProtectedRoute`) guarding `/checkout` and `/orders` history.
- **Persistence**: Cart, session, and order history persist automatically in `localStorage`.
- **Unit Testing**: Automated Vitest suite verifying reducers, memoized selectors, async thunks, and middleware logging (`npm test`).
