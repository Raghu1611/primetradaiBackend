# TaskMaster - Scalable REST API with RBAC & React UI

A professional full-stack application built as part of the Backend Developer Intern Assignment. This project demonstrates secure authentication, role-based access control (RBAC), and a responsive user interface.

##  Features
- **Secure Authentication**: JWT-based login/registration with `bcryptjs` password hashing.
- **Role-Based Access Control**:
  - `User`: Can create, view, update, and delete their own tasks.
  - `Admin`: Can view and manage all tasks across the system.
- **Complete CRUD**: Task management with title, description, and status tracking.
- **Modern UI**: Built with React, Vite, and Lucide Icons using a premium glassmorphic design.
- **API Documentation**: Built-in Swagger UI for interactive API testing.
- **Scalable Architecture**: Modular backend structure (Models-Controllers-Routes) ready for microservices expansion.

##  Technology Stack
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, Swagger.
- **Frontend**: React.js (Vite), Axios, React Router, Vanilla CSS, Lucide React.

---

##  Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed locally or a MongoDB Atlas URI

### 1. Backend Setup
```bash
cd backend
npm install
# Update .env if needed (default: Port 5000, Local MongoDB)
npm run dev
```
- **API Base URL**: `http://localhost:5000/api/v1`
- **Swagger Docs**: `http://localhost:5000/api-docs`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
- Open `http://localhost:5173` in your browser.

---

## 📝 Scalability & Security Note

### Security
1. **JWT Security**: Tokens are stored in `localStorage` for the demo but can be moved to `httpOnly` cookies for increased CSRF protection in production (partially implemented in backend).
2. **Password Hashing**: Uses `bcrypt` with a salt factor of 10.
3. **Input Validation**: `express-validator` and Mongoose schema validation prevent malformed data.
4. **CORS**: Configured to restrict access to trusted origins.


##  API Documentation
The API follows a versioning strategy (`/api/v1`). Detailed documentation is available at `/api-docs` using Swagger OpenApi 3.0.

- `POST /auth/register` - Create new account
- `POST /auth/login` - Authenticate & get token
- `GET /tasks` - List tasks (Filtered by user role)
- `POST /tasks` - Create task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Remove task

