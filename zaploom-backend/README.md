# Zaploom - API & Admin Backend

This is the backend server for Zaploom, built with Node.js, Express, and MongoDB. It provides a RESTful API for both the public frontend and the private admin dashboard.

##  Project Overview

The system is divided into two main parts:
1.  **Public API**: Open endpoints for the frontend to fetch content (Blogs, Services, etc.).
2.  **Admin API**: Secured endpoints (JWT) for the Next.js admin panel to manage content.

---

##  Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### Installation
1.  **Clone and Install**:
    ```bash
    npm install
    cd admin && npm install
    ```
2.  **Environment Setup**:
    - Backend: Create `.env` from `.env.example` in the root.
    - Admin: Create `.env.local` from `.env.example` in the `/admin` folder.
3.  **Run Development Servers**:
    - Backend: `npm run dev` (Runs on `http://localhost:3000`)
    - Admin: `cd admin && npm run dev` (Runs on `http://localhost:3001`)

---

##  API Documentation

### Base URL
`http://localhost:3000/api`

### 1. Public Content APIs (No Auth Required)
These endpoints are used by the Zaploom frontend to display content.

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/common/public/about` | `GET` | Fetch "About Us" section data. |
| `/common/public/services` | `GET` | Get all active services. |
| `/common/public/portfolios` | `GET` | Get all active portfolio projects. |
| `/common/public/portfolios/:id` | `GET` | Get detailed information for a single project. |
| `/common/public/blogs` | `GET` | Get all published blog posts. |
| `/common/public/blogs/:slug` | `GET` | Get a specific blog post by its slug. |
| `/common/public/testimonials` | `GET` | Fetch all active client testimonials. |
| `/common/public/contact` | `POST` | Submit a message through the contact form. |
| `/common/public/settings` | `GET` | Fetch general site settings (logos, social links). |
| `/common/public/pages/:slug` | `GET` | Fetch custom page content by slug. |

### 2. Admin Authentication
| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/admin/auth/login` | `POST` | Authenticate admin and receive JWT. |
| `/admin/auth/profile` | `GET` | Get current admin profile (Requires Token). |

### 3. Admin Management (Requires JWT Token)
All `/api/admin` routes require an `Authorization: Bearer <token>` header.

- **Blogs**: `GET`, `POST`, `PUT`, `DELETE` at `/api/admin/blog`
- **Services**: `GET`, `POST`, `PUT`, `DELETE` at `/api/admin/service`
- **Portfolio**: `GET`, `POST`, `PUT`, `DELETE` at `/api/admin/portfolio`
- **Testimonials**: `GET`, `POST`, `PUT`, `DELETE` at `/api/admin/testimonial`
- **Contact Submissions**: `GET`, `DELETE` at `/api/admin/contact`
- **Media Upload**: `POST /api/common/upload` (Uploads images to `/uploads/images/`)

---

##  Project Flow & Architecture

### Request Flow
1.  **Frontend Request**: The React/Vite frontend (`zaploom-frontend`) makes an HTTP request via `Axios` to the backend.
2.  **Routing**: `src/routes/index.js` directs the request to either `admin` or `common` (public) routes.
3.  **Controller**: The route maps to a controller function in `src/routes/.../controllers/`.
4.  **Model**: The controller interacts with the MongoDB Database using Mongoose models defined in `src/models/`.
5.  **Response**: The controller sends a standardized JSON response back to the frontend.

### Folder Structure Explained
-   `src/models/`: Database schemas (Schema definition for Blogs, Services, etc.).
-   `src/routes/`: API endpoint definitions and their logic (Controllers).
-   `src/utils/`: Middleware (Auth guards, file upload config) and helper functions.
-   `admin/`: The Next.js based administrative dashboard.
-   `uploads/`: Storage for images uploaded via the Admin panel.

### Database Interaction
The project uses **Mongoose** for object modeling. Each feature (Blog, Service, etc.) has its own model and controller to ensure clean, modular code.

---

##  Deployment & Scripts
- `npm run seed:all`: Populates the database with initial sample data.
- `npm start`: Starts the production server.

