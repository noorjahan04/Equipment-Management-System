```markdown
# Equipment Management System

A comprehensive equipment management system with authentication, maintenance tracking, and business rule enforcement.

## 🚀 Features

- ✅ User Authentication (Register/Login/Logout)
- ✅ Equipment CRUD operations
- ✅ Dynamic Equipment Types from Database
- ✅ Maintenance Logging with Auto-status Update
- ✅ Business Rule: 30-day Active Status Constraint
- ✅ Maintenance History View
- ✅ Filtering by Status
- ✅ Search Functionality
- ✅ Pagination
- ✅ Server-side Sorting
- ✅ Beautiful UI with Tailwind CSS
- ✅ MongoDB Database with MVC Architecture

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4 or higher)
- npm or yarn
- Git

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router DOM** - Routing
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **Lucide React** - Icons



## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd equipment-management-system

## 2. Backend Setup

cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/equipment-management
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=30d
EOF

# Start MongoDB (if not running)
# On macOS with Homebrew:
brew services start mongodb-community

# On Ubuntu:
sudo systemctl start mongod

# On Windows:
# net start MongoDB

## 3. Frontend Setup

cd ../frontend

# Install dependencies
npm install

## 4. Database Initialization

cd ../db

# Initialize database with collections and indexes
mongosh equipment-management init.js

# Optional: Seed with sample data
npm install mongodb bcryptjs
node seed.js


## 5. Equipment Type Setup

The system automatically creates default equipment types on first run:

 - HVAC

 - Electrical

 - Plumbing

 - Safety

 - IT

 - Medical

 - Kitchen

 - Office

## 🚀 Running the Application

# Development Mode

-Terminal 1 - Backend:
cd backend
npm run dev
# Server runs on http://localhost:5000

Terminal 2 - Frontend:
cd frontend
npm run dev
# App runs on http://localhost:3000

## Production Build

# Backend
cd backend
npm start

# Frontend
cd frontend
npm run build
npm run preview


## 📮 Postman API Testing Guide

- Authentication Endpoints

# 1. Register User

POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
}

# Success Response (201 Created):

{
    "success": true,
    "data": {
        "_id": "65d8a1b2c3d4e5f6a7b8c9d0",
        "name": "John Doe",
        "email": "john@example.com",
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
}

# 2. Login User

POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
    "email": "john@example.com",
    "password": "password123"
}

# Success Response (200 OK):

{
    "success": true,
    "data": {
        "_id": "65d8a1b2c3d4e5f6a7b8c9d0",
        "name": "John Doe",
        "email": "john@example.com",
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
}

## Equipment Type Endpoints

# 3. Get All Equipment Types

GET http://localhost:5000/api/equipment-types
Authorization: Bearer YOUR_TOKEN_HERE

# Success Response (200 OK):

{
    "success": true,
    "data": [
        {
            "_id": "65d8a1b2c3d4e5f6a7b8c9d1",
            "name": "HVAC",
            "description": "Heating, Ventilation, and Air Conditioning",
            "createdAt": "2024-02-22T10:30:00.000Z"
        },
        {
            "_id": "65d8a1b2c3d4e5f6a7b8c9d2",
            "name": "Electrical",
            "description": "Electrical equipment and panels",
            "createdAt": "2024-02-22T10:30:00.000Z"
        }
    ]
}

## Equipment Endpoints

# 4. Create Equipment

POST http://localhost:5000/api/equipment
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
    "name": "Air Conditioner - Unit A",
    "type": "65d8a1b2c3d4e5f6a7b8c9d1",
    "status": "Active",
    "lastCleanedDate": "2024-02-15"
}

# Success Response (201 Created):

{
    "success": true,
    "data": {
        "_id": "65d8a1b2c3d4e5f6a7b8c9d3",
        "name": "Air Conditioner - Unit A",
        "type": {
            "_id": "65d8a1b2c3d4e5f6a7b8c9d1",
            "name": "HVAC"
        },
        "status": "Active",
        "lastCleanedDate": "2024-02-15T00:00:00.000Z",
        "createdBy": "65d8a1b2c3d4e5f6a7b8c9d0",
        "createdAt": "2024-02-22T11:00:00.000Z"
    }
}

# 5. Get All Equipment (with filters, sorting, pagination)

GET http://localhost:5000/api/equipment?page=1&limit=10&sortBy=name&sortOrder=asc&status=Active&search=Air
Authorization: Bearer YOUR_TOKEN_HERE

# Success Response (200 OK):

{
    "success": true,
    "data": [
        {
            "_id": "65d8a1b2c3d4e5f6a7b8c9d3",
            "name": "Air Conditioner - Unit A",
            "type": {
                "_id": "65d8a1b2c3d4e5f6a7b8c9d1",
                "name": "HVAC"
            },
            "status": "Active",
            "lastCleanedDate": "2024-02-15T00:00:00.000Z",
            "createdAt": "2024-02-22T11:00:00.000Z"
        }
    ],
    "pagination": {
        "page": 1,
        "limit": 10,
        "total": 1,
        "pages": 1
    }
}

# 6. Get Single Equipment

GET http://localhost:5000/api/equipment/65d8a1b2c3d4e5f6a7b8c9d3
Authorization: Bearer YOUR_TOKEN_HERE

# Success Response (200 OK):

{
    "success": true,
    "data": {
        "_id": "65d8a1b2c3d4e5f6a7b8c9d3",
        "name": "Air Conditioner - Unit A",
        "type": {
            "_id": "65d8a1b2c3d4e5f6a7b8c9d1",
            "name": "HVAC"
        },
        "status": "Active",
        "lastCleanedDate": "2024-02-15T00:00:00.000Z",
        "createdBy": "65d8a1b2c3d4e5f6a7b8c9d0",
        "createdAt": "2024-02-22T11:00:00.000Z"
    }
}

# 7. Update Equipment

PUT http://localhost:5000/api/equipment/65d8a1b2c3d4e5f6a7b8c9d3
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
    "name": "Air Conditioner - Unit A (Updated)",
    "status": "Under Maintenance"
}

# Success Response (200 OK):

{
    "success": true,
    "data": {
        "_id": "65d8a1b2c3d4e5f6a7b8c9d3",
        "name": "Air Conditioner - Unit A (Updated)",
        "type": {
            "_id": "65d8a1b2c3d4e5f6a7b8c9d1",
            "name": "HVAC"
        },
        "status": "Under Maintenance",
        "lastCleanedDate": "2024-02-15T00:00:00.000Z",
        "createdAt": "2024-02-22T11:00:00.000Z"
    }
}

# 8. Delete Equipment

DELETE http://localhost:5000/api/equipment/65d8a1b2c3d4e5f6a7b8c9d3
Authorization: Bearer YOUR_TOKEN_HERE

# Success Response (200 OK):

{
    "success": true,
    "message": "Equipment deleted successfully"
}

# Maintenance Endpoints

# 9. Create Maintenance Log

POST http://localhost:5000/api/maintenance
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
    "equipment": "65d8a1b2c3d4e5f6a7b8c9d3",
    "maintenanceDate": "2024-02-22",
    "notes": "Routine maintenance and filter cleaning",
    "performedBy": "John Smith"
}

# Success Response (201 Created):

{
    "success": true,
    "data": {
        "_id": "65d8a1b2c3d4e5f6a7b8c9d4",
        "equipment": {
            "_id": "65d8a1b2c3d4e5f6a7b8c9d3",
            "name": "Air Conditioner - Unit A"
        },
        "maintenanceDate": "2024-02-22T00:00:00.000Z",
        "notes": "Routine maintenance and filter cleaning",
        "performedBy": "John Smith",
        "createdBy": "65d8a1b2c3d4e5f6a7b8c9d0",
        "createdAt": "2024-02-22T11:30:00.000Z"
    }
}

# 10. Get Maintenance History

GET http://localhost:5000/api/maintenance/equipment/65d8a1b2c3d4e5f6a7b8c9d3/maintenance?page=1&limit=10
Authorization: Bearer YOUR_TOKEN_HERE

# Success Response (200 OK):

{
    "success": true,
    "data": [
        {
            "_id": "65d8a1b2c3d4e5f6a7b8c9d4",
            "equipment": {
                "_id": "65d8a1b2c3d4e5f6a7b8c9d3",
                "name": "Air Conditioner - Unit A"
            },
            "maintenanceDate": "2024-02-22T00:00:00.000Z",
            "notes": "Routine maintenance and filter cleaning",
            "performedBy": "John Smith",
            "createdAt": "2024-02-22T11:30:00.000Z"
        }
    ],
    "pagination": {
        "page": 1,
        "limit": 10,
        "total": 1,
        "pages": 1
    }
}

## 🧪 Business Rule Test Cases

- Test Case 1: Status Update on Maintenance

Step 1: Create equipment with "Under Maintenance" status
POST http://localhost:5000/api/equipment
{
    "name": "Test Equipment",
    "type": "TYPE_ID",
    "status": "Under Maintenance",
    "lastCleanedDate": "2024-01-15"
}

Step 2: Add maintenance log
POST http://localhost:5000/api/maintenance
{
    "equipment": "EQUIPMENT_ID",
    "maintenanceDate": "2024-02-22",
    "notes": "Test maintenance",
    "performedBy": "Tester"
}

Step 3: Verify equipment updated
GET http://localhost:5000/api/equipment/EQUIPMENT_ID


- Test Case 2: Active Status Constraint

# Attempt to create equipment with old last cleaned date:

POST http://localhost:5000/api/equipment
{
    "name": "Old Equipment",
    "type": "TYPE_ID",
    "status": "Active",
    "lastCleanedDate": "2024-01-01"  // More than 30 days old
}

# Expected Response (400 Bad Request):

{
    "success": false,
    "message": "Equipment cannot be marked as Active if last cleaned date is older than 30 days"
}


## 🤔 Assumptions Made

1. Authentication: Every user has their own equipment data (multi-tenant)

2. Date Format: All dates are stored in ISO format in database

3. Equipment Types: Pre-populated with default types, but fully dynamic

4. Business Rules: 30-day rule applies only when setting status to "Active"

5. Time Zone: All dates are treated as UTC in backend

6. Pagination: Default page size is 10 items

7. Search: Text search is case-insensitive

8. Validation: All required fields are validated on both frontend and backend
