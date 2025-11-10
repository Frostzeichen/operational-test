# Task Manager Web Application

A full-stack task management application built with Django REST Framework and React.

**Developer:** Terenz Jomar Dela Cruz

---

## 🚀 Tech Stack

**Backend:**
- Python 3.13+
- Django 5.2.8
- Django REST Framework 3.16.1
- django-cors-headers 4.9.0
- SQLite Database
- Poetry (Dependency Management)

**Frontend:**
- React 18 (Hooks)
- Vite (Build Tool)
- Axios (HTTP Client)
- Modern ES6+ JavaScript

---

## 📁 Project Structure

```
operational-test/
├── backend/              # Django REST API
│   ├── config/          # Project settings
│   ├── tasks/           # Tasks app (models, views, serializers)
│   ├── manage.py
│   └── pyproject.toml
├── frontend/            # React Application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service layer
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Python 3.13+
- Node.js 18+
- Poetry (install via `pip install poetry`)

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
poetry install

# Run database migrations
poetry run python manage.py migrate

# (Optional) Create superuser for admin panel
poetry run python manage.py createsuperuser

# Start development server
poetry run python manage.py runserver
```

Backend will be available at: **http://localhost:8000**

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at: **http://localhost:5173**

---

## 📡 API Endpoints

Base URL: `http://localhost:8000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/tasks/` | Retrieve all tasks |
| `POST` | `/tasks/` | Create a new task |
| `GET` | `/tasks/{id}/` | Retrieve a specific task |
| `PUT` | `/tasks/{id}/` | Update task (title & description) |
| `PATCH` | `/tasks/{id}/` | Toggle task completion status |
| `DELETE` | `/tasks/{id}/` | Delete a task |

### API Examples

**Create Task:**
```json
POST /api/tasks/
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false
}
```

**Update Task:**
```json
PUT /api/tasks/1/
{
  "title": "Buy groceries (updated)",
  "description": "Milk, eggs, bread, cheese"
}
```

**Toggle Completion:**
```json
PATCH /api/tasks/1/
{
  "completed": true
}
```

---

## 🎯 Features

### Backend (Django REST Framework)
- ✅ Custom ViewSet implementation (using `viewsets.ViewSet`, not ModelViewSet)
- ✅ Complete CRUD operations for tasks
- ✅ Proper HTTP status codes (200, 201, 204, 400, 404)
- ✅ Error handling with descriptive messages
- ✅ CORS configuration for cross-origin requests
- ✅ SQLite database with migrations
- ✅ Django admin panel integration

### Frontend (React)
- ✅ Modern React with Hooks (useState, useEffect)
- ✅ Component-based architecture
- ✅ Real-time task list updates
- ✅ Create new tasks with title and description
- ✅ Edit existing tasks inline
- ✅ Toggle task completion with checkbox
- ✅ Delete tasks with confirmation
- ✅ Loading states during API calls
- ✅ Error message display
- ✅ Clean, responsive UI

---

## 🧪 Testing

### Manual Testing Checklist

**Backend API:**
- ✅ All endpoints respond correctly
- ✅ DRF browsable API works at `/api/tasks/`
- ✅ CRUD operations persist to database
- ✅ Proper validation and error responses

**Frontend UI:**
- ✅ Task list displays all tasks
- ✅ Can create tasks via form
- ✅ Can edit tasks inline
- ✅ Checkbox toggles completion status
- ✅ Delete button removes tasks
- ✅ Loading indicators show during operations
- ✅ Errors display user-friendly messages

**Integration:**
- ✅ Frontend successfully connects to backend
- ✅ All CRUD operations work end-to-end
- ✅ No CORS errors
- ✅ UI updates reflect database changes

### Quick Test

1. Start both servers (backend + frontend)
2. Visit http://localhost:5173
3. Create a new task
4. Edit the task
5. Mark it as completed
6. Delete the task
7. Verify in Django admin at http://localhost:8000/admin/

---

## 📝 Implementation Notes

### Task Model
```python
class Task(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    completed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
```

### ViewSet Architecture
- Implemented using `viewsets.ViewSet` (not ModelViewSet) as required
- All 6 CRUD methods manually implemented:
  - `list()` - GET all tasks
  - `create()` - POST new task
  - `retrieve()` - GET single task
  - `update()` - PUT full update
  - `partial_update()` - PATCH completion toggle
  - `destroy()` - DELETE task

### Frontend Architecture
- **Service Layer:** Centralized API calls in `services/api.js`
- **Component Separation:**
  - `TaskForm.jsx` - Task creation form
  - `TaskItem.jsx` - Individual task display with edit mode
  - `App.jsx` - Main container with state management
- **State Management:** React Hooks for local state
- **Error Handling:** Try-catch blocks with user feedback

---

## 🔧 Development Decisions

1. **ViewSet over ModelViewSet:** Manually implemented all ViewSet methods to demonstrate understanding of DRF internals and meet test requirements

2. **PATCH Endpoint Specificity:** Limited to `completed` field only as per requirements, while PUT handles full updates

3. **Component Architecture:** Separated concerns between form, list, and item components for maintainability

4. **API Service Layer:** Abstracted axios calls for reusability and easier maintenance

5. **Inline Editing:** Task editing happens in-place without navigation for better UX

6. **Error States:** Comprehensive error handling at both API and UI levels

---

## 🚦 Running in Production

### Backend
```bash
cd backend
poetry run python manage.py collectstatic
poetry run gunicorn config.wsgi:application
```

### Frontend
```bash
cd frontend
npm run build
# Serve the dist/ folder with your preferred web server
```

**Note:** Update `ALLOWED_HOSTS` in `config/settings.py` and API base URL in `frontend/src/services/api.js` for production deployment.

---

## 🎓 Learning Outcomes

This project demonstrates:
- Django REST Framework ViewSet implementation
- React Hooks and modern component patterns
- RESTful API design and implementation
- Frontend-backend integration
- Error handling and loading states
- Clean code architecture and separation of concerns

---

## 📧 Contact

**Terenz Jomar Dela Cruz**
Submitted for: Software Developer Operational Test
Email: hr@abba.works

---

## 📄 License

This project was created as part of a technical assessment for ABBA Works.
