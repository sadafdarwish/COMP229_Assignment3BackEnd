# COMP229 Assignment 3 – Portfolio API

This starter matches the rubric in your screenshots: MongoDB database named **Skeleton**, two collections (**contacts**, **users**), and REST endpoints for full CRUD.

## 1) Setup

```bash
# 1. Open a terminal in this folder
npm install

# 2. Copy env example -> .env and paste your MongoDB URI
cp .env.example .env
# edit .env and set MONGODB_URI=... and optionally PORT=3000

# 3. Run (dev reload) or start
npm run dev
# or
npm start
```

When it runs, open http://localhost:3000/ and you should see:
```json
{"message":"Welcome to My Portfolio application."}
```

## 2) MongoDB

- Create a **database** named **Skeleton** in your MongoDB (Atlas or local).
- Your connection string can point to any db, but name it Skeleton for screenshots.

### Collections & Fields

**contacts**
- firstname: string
- lastname: string
- email: string

**users**
- name: string
- email: string
- password: string
- created: Date (auto)
- updated: Date (auto updated on PUT)

## 3) REST API

### Contacts
- GET    `/api/contacts` – get all contacts
- GET    `/api/contacts/:id` – get contact by id
- POST   `/api/contacts` – create contact
- PUT    `/api/contacts/:id` – update contact by id
- DELETE `/api/contacts/:id` – delete contact by id
- DELETE `/api/contacts` – remove all contacts

**POST example (contacts)**
```json
{
  "firstname": "Ada",
  "lastname": "Lovelace",
  "email": "ada@example.com"
}
```

### Users
- GET    `/api/users` – get all users
- GET    `/api/users/:id` – get user by id
- POST   `/api/users` – create user
- PUT    `/api/users/:id` – update user by id
- DELETE `/api/users/:id` – delete user by id
- DELETE `/api/users` – remove all users

**POST example (users)**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

## 4) What to Screenshot for Submission

1. **MongoDB Atlas (or Compass)** showing:
   - Database named **Skeleton**
   - Collections **contacts** and **users**
   - Your connection string (URI) visible (you can blur user/pass).

2. **Browser** showing `http://localhost:3000/` with the welcome JSON.

3. **Postman/Thunder Client** tests for:
   - POST, GET, GET by id, PUT, DELETE by id, DELETE all (for both contacts and users).

4. **GitHub** repository link (commit with this starter).

## Notes
- Passwords are stored as plain text only to match the simple assignment spec.
- For production you would never store raw passwords.
