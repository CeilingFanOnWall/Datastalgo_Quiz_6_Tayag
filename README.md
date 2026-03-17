# Tree Service Site

Tree Service Site is a full-stack web application for listing arborist and tree-related services, allowing users to browse services, apply as sellers, manage services, and place orders.

This README focuses only on the currently implemented website flow for users, sellers, admins, services, and orders. It intentionally does not cover chatbot or subscription features.

## Tech Stack

- Backend: Django, Django REST Framework, Simple JWT
- Frontend: React, Redux, React Router, Bootstrap
- Database: SQLite

## Project Structure

- `backend/` Django backend and API
- `frontend/` React frontend

## How the Website Works

The website supports three account roles:

- `User`: default role after website registration
- `Seller`: a user promoted after admin approval of a seller application
- `Admin`: a user manually promoted to manage users and approve seller applications

Current workflow:

1. A visitor registers on the website and is created as a `User`.
2. A `User` can browse services and place an order for a service.
3. A `User` can submit a seller application.
4. An `Admin` reviews seller applications from the admin users page.
5. If approved, the user becomes a `Seller` and is assigned a merchant ID.
6. A `Seller` can open the seller dashboard and create, edit, and delete services.
7. A user can view their profile and order history.

## Create a Virtual Environment

From the project root, create a virtual environment:

```powershell
py -m venv .venv
```

Activate it in PowerShell:

```powershell
& ".\.venv\Scripts\Activate.ps1"
```

If PowerShell blocks script execution, run this once in PowerShell as your user:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## Backend Setup

From the project root:

```powershell
& ".\.venv\Scripts\Activate.ps1"
cd backend
py -m pip install -r requirements.txt
py manage.py migrate
py manage.py runserver
```

Backend will run at `http://127.0.0.1:8000/`.

## Frontend Setup

Open another terminal in the project root:

```powershell
cd frontend
npm install
npm start
```

Frontend will run at `http://localhost:3000/`.

## How to Run the Website

You need two terminals:

Terminal 1 for backend:

```powershell
& ".\.venv\Scripts\Activate.ps1"
cd backend
py manage.py runserver
```

Terminal 2 for frontend:

```powershell
cd frontend
npm start
```

Then open:

- Frontend: `http://localhost:3000/`
- Backend API: `http://127.0.0.1:8000/`

## How to Create a User Account

1. Open the frontend in your browser.
2. Click `Sign Up`.
3. Fill in the required fields:
	- email
	- username
	- phone number
	- first name
	- last name
	- location
	- gender
	- password
	- confirm password
4. Submit the form.
5. The account will be created with role `User`.

After registration, sign in through the `Sign In` page using email and password.

## Creating an Admin User

Normal registration from the website creates a user with role `User`.
To create an admin account for managing seller applications, first register a normal account on the website, then promote it through Django shell.

From the `backend/` folder, run:

```powershell
py manage.py shell
```

Then run this inside the shell:

```python
from users.models import CustomUser

user = CustomUser.objects.get(email="your_email@example.com")
user.role = "Admin"
user.is_staff = True
user.is_superuser = True
user.save()

print(user.email, user.role)
```

Replace `your_email@example.com` with the email address of the account you registered on the website.

After that, sign in using that account on the website. You will be able to open the admin-only user management page at:

`/admin/users`

## How to Submit a Seller Application as a User

1. Sign in using a normal user account.
2. Open the `Apply Seller` page.
3. Submit the seller application.
4. The application will be saved with status `Pending`.
5. Wait for an admin to approve or decline the application.

If approved, your account role changes from `User` to `Seller`.

## How to Approve a Seller Application as an Admin

1. Sign in using an admin account.
2. Open `/admin/users`.
3. Open the `Seller Applications` tab.
4. Find the pending application.
5. Click `Approve`.
6. Enter the merchant ID in the approval modal.
7. Confirm the approval.

When approved:

- the application status becomes `Approved`
- the user role becomes `Seller`
- the merchant ID is stored on that user account

To decline instead:

1. Click `Decline`.
2. Enter a decline reason in the modal.
3. Confirm the decline.

## How Seller Accounts Work

After a user is approved as a seller:

1. They can sign in normally.
2. They can access the seller dashboard.
3. They can create a service by entering:
	- service name
	- description
	- price
	- duration of service
	- rating
	- sample image
4. They can also edit or delete the services they created.

## User Roles

- `User`: default role after website registration
- `Seller`: user promoted after admin approval of a seller application
- `Admin`: manually promoted account that can manage users and approve seller applications

## Main Pages

- `/` shows the list of available services
- `/service/:id` shows service details
- `/login` allows sign in using email
- `/register` creates a normal user account
- `/apply-seller` allows a user to request seller access
- `/admin/users` allows admins to manage users and seller applications
- `/seller/dashboard` allows sellers to manage their services
- `/profile` shows user details and order history

## Important Notes

- Seller applications are submitted from the website and approved by an admin.
- Service images are stored locally through Django media handling.
- `.gitignore` is already added at the project root.
- The first admin account must still be promoted manually through Django shell.
- Frontend and backend must both be running at the same time for the site to work properly.

## Common Commands

Backend migrations:

```powershell
cd backend
py manage.py makemigrations
py manage.py migrate
```

Open Django shell:

```powershell
cd backend
py manage.py shell
```

Generate backend requirements file:

```powershell
cd backend
py -m pip freeze > requirements.txt
```
