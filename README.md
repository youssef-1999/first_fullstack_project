# Full stack registration app (Laravel API + React)

Registration and account management, split into a Laravel API with Sanctum tokens and a React front end that consumes it. The API also exposes a small Gemini chat endpoint.

## Backend, `Backend/` (Laravel)

Endpoints in `Backend/routes/api.php`:

| Method | Route | Auth |
| --- | --- | --- |
| POST | /register | public |
| POST | /login | public |
| POST | /logout | public |
| GET | /user | sanctum |
| POST | /resetPassword | sanctum |
| DELETE | /deleteUser | sanctum |
| POST | /profile/image | sanctum |

Passwords are hashed and exchanged for Sanctum personal access tokens. The users table carries name, email, password, gender, and an optional profile image. Registration validates name, gender, a unique email, and a confirmed password of at least 8 characters. `app/Services/GeminiService.php` posts a prompt to the Gemini API and returns the reply text; `ChatController` uses it.

## Front end, `register-app_frontend/` (React)

Vite, React 19, Tailwind CSS 4, react-router-dom, axios. Pages: Home, Login, Register, Profile, with a shared Navbar.

## Run locally

Backend:

```bash
cd Backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

The example env is set to SQLite, so no database server is needed. Add the Gemini API key to `Backend/.env` before using the chat endpoint; the variable is read in `app/Services/GeminiService.php`.

Front end:

```bash
cd register-app_frontend
npm install
npm run dev
```
