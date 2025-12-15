# Restaurant POS Frontend

Frontend application for the Restaurant POS system, built with Vue 3 and Laravel Sanctum authentication.

## Features

- **Authentication**: Login system for Admin and Cashier (Kasir).
- **Admin Dashboard**: Manage users, products, categories, tables, and view order history.
- **POS (Point of Sale)**: Interface for cashiers to process orders (Cart, Checkout, Receipt).
- **Role-Based Access**: Segregated features for Admin and Cashier roles.

## Tech Stack

- **Vue 3** (Composition API)
- **Vite**
- **Pinia** (State Management)
- **Tailwind CSS**
- **Axios**
- **SweetAlert2**

## Backend Repository

This frontend requires the following backend API to function:
[https://github.com/firdanbash/backend-api-restaurant.git](https://github.com/firdanbash/backend-api-restaurant.git)

Please follow the setup instructions in the backend repository before running this frontend.

## Installation

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd frontend-restaurant
    ```

2.  **Install Dependencies**

    ```bash
    npm install
    ```

3.  **Environment Setup**
    Copy the example environment file:

    ```bash
    cp .env.example .env
    ```

    Edit `.env` to match your backend URL:

    ```env
    VITE_API_BASE_URL=http://localhost:8000/api
    ```

4.  **Run Development Server**

    ```bash
    npm run dev
    ```

5.  **Build for Production**
    ```bash
    npm run build
    ```

## Project Structure

- `src/views`: Contains page components (Login, Admin/_, Kasir/_).
- `src/components`: Reusable UI components.
- `src/stores`: Pinia state definitions (Auth, Cart).
- `src/services`: API service modules.

## Default Credentials

Assuming backend seeders have been run:

- **Admin**: `admin@admin.com` / `password123`
- **Kasir**: `kasir@kasir.com` / `password123`

---

_Note: This project was developed with the assistance of AI._
