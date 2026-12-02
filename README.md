# CSI St Mark's Church — React + Plain PHP/MySQL

```
csi_church/
├── backend/    Plain PHP (no framework) + MySQL — JSON API, admin panel, member area
└── frontend/   Vite + React + Tailwind CSS — public site, admin panel UI, member profile
```

## 1. Run the backend

```
cd backend
php -S localhost:8080 index.php
```

`index.php` is used as PHP's built-in-server *router*, so clean URLs like
`/api/home` work without a `.php` extension. (`.htaccess` does the same job
on Apache.) Database credentials are at the top of `backend/config.php`.

### Endpoints

| Endpoint | Used by |
|---|---|
| `GET /api/home` | Home page — banners, quote of the day, wedding/birthday wishes |
| `POST /api/login` | Member login |
| `POST /api/forgot-password` | Member forgot-password |
| `GET/POST /api/member/profile` | Member profile view/edit (requires member login) |
| `POST /api/admin/login` / `logout` / `GET /me` | Admin auth |
| `GET/POST /api/admin/banners` | Admin: banner CRUD (with image upload) |
| `GET/POST /api/admin/events` | Admin: event CRUD |
| `GET/POST /api/admin/quotes` | Admin: quote editing (list + edit only, same as original) |
| `GET/POST /api/admin/card-members` | Admin: church member record CRUD |

Every endpoint is a short, readable PHP file in `backend/api/` — open any one
to see exactly what SQL it runs.

## 2. Run the frontend

```
cd frontend
npm install        # needs internet access, only required once
npm run dev
```

Open **`http://localhost:5173`**:
- Public site at `/`
- Member login at `/login`, profile at `/member-profile`
- Admin panel at `/admin` (login at `/admin/login`)

Requests to `/api/...` are proxied to the PHP backend on port 8080 in dev
(`frontend/vite.config.js`) — start the backend first.

### Building for production

```
cd frontend && npm run build
```

Produces static files in `frontend/dist/`. Point `/api/...` at your live PHP
backend (reverse proxy, or edit the `fetch()` calls to a full URL).

## What's in this version

- **Public site**: all pages, same content as the original.
- **Member area**: login, forgot-password, and profile view/edit (a member
  can update their own contact details — email, mobile numbers, address,
  qualification, profession, company). Church-internal fields (Status,
  Relationship, Card No, etc.) are admin-only, not self-editable — a
  judgment call, not something the original specified either way.
- **Admin panel**: login, dashboard, and full CRUD for Banners (including
  image upload), Events, Card Members, and Quotes (edit-only — the original
  admin panel never supported adding/deleting quotes, so neither does this).
- Same database, same tables, same column names as the original throughout.

## `membermgmt/` — included, but not converted

`backend/membermgmt/` is the original standalone app, copied in as-is. It's
**not** part of the React frontend or the new plain-PHP API — it's its own
separate PHP application with its own `api/`, `frontend/`, and `uploads/`
folders, exactly as it was in the original backup. It runs on its own; visit
it directly (e.g. `http://localhost:8080/membermgmt/`) rather than through
the React site. Converting it to match this project's architecture would be
a comparable-sized project on its own — this just makes sure it isn't lost.

## SMS sending on forgot-password

The original site's SMS code (via textmysms.com) is now in
`backend/api/forgot-password.php`, commented out, with the real API key and
request format carried over from the original `CallAPI()` function. Read the
comment there before uncommenting — the API key is live and has now been
copied across a few backups, so treat it as something to rotate rather than
trust blindly, especially if this project is ever made public.
- Admin and member passwords are compared as **md5 hashes**, same as the
  original code — carried over as-is, not a recommendation; a real upgrade
  would move to `password_hash()`/`password_verify()`.

## A known mismatch carried over from the original site (not introduced here)

`backend/api/login.php` checks the `MobNo` column; `backend/api/forgot-password.php`
checks a `Mobile_1` column. That's exactly what the original site's code did —
if your real `masterdb` table only has one of these columns, reconcile that
there, not here.

## Note on `npm install`

I have no internet access while building this, so I wrote `frontend/package.json`
with the exact dependency versions needed, but couldn't run `npm install`
myself to confirm it installs cleanly — you'll need to run it yourself and
let me know if anything comes up.
