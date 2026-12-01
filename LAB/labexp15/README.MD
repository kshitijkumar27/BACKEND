# Experiment 15: Django To-Do Application

## Objective

To install, set up, and build a simple **To-Do application using the Django web framework and SQLite database**.

By completing this experiment, we understand:

- Django project structure
- Purpose of important Django-generated files
- Django management commands
- SQLite database integration
- Basic CRUD operations
- Create, Read, Update, and Delete functionality

---

## Technologies Used

- Python
- Django
- SQLite
- HTML
- Django Development Server

---

# Django

**Django** is a Python web framework used to develop web applications.

In this experiment, Django is used to build a To-Do application that demonstrates basic database operations and Django's project organization.

---

# CRUD Operations

The To-Do application is designed around the four fundamental database operations:

| Operation | Meaning | To-Do Application |
|---|---|---|
| Create | Add new data | Add a new task |
| Read | Retrieve data | Display tasks |
| Update | Modify existing data | Edit/update a task |
| Delete | Remove data | Delete a task |

These operations are commonly referred to as **CRUD**.

---

# Django Application Flow

The general structure of the application can be represented as:

```text
User / Browser
      │
      │ HTTP Request
      ▼
┌─────────────────┐
│     Django      │
│      URLs       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│      Views      │
│ Application     │
│     Logic       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│     Models      │
│      Data       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│     SQLite      │
│    Database     │
└─────────────────┘
```

---

# `manage.py`

The provided project contains Django's command-line management utility:

```python
#!/usr/bin/env python

"""Django's command-line utility for administrative tasks."""

import os
import sys
```

The main function configures the Django settings module:

```python
os.environ.setdefault(
    'DJANGO_SETTINGS_MODULE',
    'todo_project.settings'
)
```

This tells Django to use the settings defined inside:

```text
todo_project.settings
```

---

## Django Command-Line Utility

The following code imports Django's command execution utility:

```python
from django.core.management import execute_from_command_line
```

Commands entered after `manage.py` are passed to Django using:

```python
execute_from_command_line(sys.argv)
```

Therefore, `manage.py` acts as the main command-line entry point for managing the Django project.

---

# Important `manage.py` Commands

## Run Development Server

```bash
python manage.py runserver
```

Starts Django's development server.

The application is normally available at:

```text
http://127.0.0.1:8000/
```

---

## Create Migrations

```bash
python manage.py makemigrations
```

Creates migration files based on changes made to Django models.

---

## Apply Migrations

```bash
python manage.py migrate
```

Applies migrations to the database.

---

## Create Administrator

```bash
python manage.py createsuperuser
```

Creates an administrative user for Django's administration interface.

---

# Django Project Structure

The experiment introduces the organization of a Django project.

A Django To-Do project generally separates project configuration from application functionality.

```text
django_todo_app/
│
├── manage.py
│
├── db.sqlite3
│
├── todo_project/
│
└── ...
```

The exact remaining files depend on the project implementation.

---

# `todo_project`

The provided `manage.py` references:

```text
todo_project.settings
```

Therefore, `todo_project` is the Django project configuration package used by this application.

It contains the configuration required by the Django project.

---

# SQLite Database

The objective specifies **SQLite** as the database used for the To-Do application.

SQLite provides persistent storage for application data without requiring a separate database server.

For a To-Do application, the database can be used to maintain task information required by CRUD operations.

---

# Django Project Setup

## 1. Open the Project

Open the Django To-Do project folder in Visual Studio Code.

---

## 2. Activate the Virtual Environment

If the project uses a Python virtual environment, activate it before running Django commands.

---

## 3. Install Django

If Django is not already installed in the active environment:

```bash
pip install django
```

---

## 4. Apply Database Migrations

```bash
python manage.py migrate
```

---

## 5. Start the Server

```bash
python manage.py runserver
```

---

## 6. Open the Application

Open the address displayed by Django, normally:

```text
http://127.0.0.1:8000/
```

---

# Role of `manage.py`

`manage.py` provides access to Django administrative operations.

It is used for tasks such as:

- Running the development server
- Creating migrations
- Applying migrations
- Creating administrative users
- Executing Django management commands

The file also configures:

```python
DJANGO_SETTINGS_MODULE
```

to:

```text
todo_project.settings
```

so Django knows which project settings to load.

---

# Basic To-Do Application Functionality

The purpose of the application is to demonstrate CRUD operations.

### Create

Create a new To-Do task.

### Read

Retrieve and display existing tasks.

### Update

Modify an existing task.

### Delete

Remove a task from the application.

---

# Key Concepts Demonstrated

- Python Web Development
- Django Framework
- Django Project Structure
- `manage.py`
- Django Management Commands
- Django Settings
- SQLite Database
- Database Migrations
- Development Server
- CRUD Operations
- Create
- Read
- Update
- Delete

---

## Result

Successfully studied the setup and structure of a **Django To-Do application using SQLite**.

The experiment introduces Django's project structure, the role of `manage.py`, Django management commands, database setup, and the purpose of implementing basic **Create, Read, Update, and Delete (CRUD)** functionality in a To-Do application.

---

**Kshitij Kumar**  
**SAP ID: 590011593**