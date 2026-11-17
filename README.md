# MedPoint — web (Next.js)

Web frontend for **MedPoint**, an online pharmacy (graduation project).
The backend is the ASP.NET Core API in [MedPoint](https://github.com/khushnudbekholbutaev/MedPoint).

- **Shop:** home with banners, popular and new medicines; catalog with categories, search and pages; medicine page; cart; checkout with payment method; favorites; my orders (with cancel); profile; login and sign-up.
- **Admin panel** (`/admin`, Admin role only): dashboard, medicines (add/edit/delete with image), catalogs and categories, banners, orders (cancel), users.
- **Languages:** O'zbekcha (default), Русский, English — switcher in the header; the choice is remembered.

## Stack

Next.js 15 (App Router, plain JavaScript) · React 19 · Tailwind CSS 4 · TanStack Query · lucide-react icons.

## Run it

1. Start the backend (from the MedPoint repo, branch `frontend-support`):

   ```bash
   docker compose up --build        # API on http://localhost:8081, PostgreSQL inside
   ```

   or without Docker: `dotnet run --project src/MedPoint.Api` with a local PostgreSQL and
   `ConnectionStrings__DefaultConnection` set. The database tables are created automatically on start.
   In Development an admin account is created from `appsettings.Development.json`
   (phone `+998900000000`, password `Admin123!` — change it).

2. Start the frontend:

   ```bash
   cp .env.example .env.local       # set NEXT_PUBLIC_API_URL if the API is not on :8081
   npm install
   npm run dev                      # http://localhost:3000
   ```

   Production build: `npm run build && npm start`.

## Structure

```
src/
  app/                 pages (App Router)
    page.js            home
    catalog/           catalog, filters, search
    medications/[id]/  medicine page
    cart/ checkout/ favorites/ orders/ profile/ login/ register/
    admin/             admin panel (layout with sidebar + pages)
  components/          Header, Footer, MedicationCard, OrderCard, ui.js (buttons, inputs, modal...)
  lib/
    api.js             all API calls in one place
    auth.js            login state (JWT in localStorage), current user
    shop.js            cart and favorites hooks
    i18n/              uz.js, ru.js, en.js dictionaries + provider
```

All pages talk to the API from the browser with the JWT in the `Authorization` header,
so the API's CORS policy must allow the frontend origin (it allows all origins now).
