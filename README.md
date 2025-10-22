# ITAM — Client-ready Demo (v2)

This is a client-ready demo of the IT Asset Management (ITAM) system. It includes a modern UI, seed data, QR scanning, dark/light theme toggle, and a mock Azure sync endpoint. Use this to demo the platform to clients.

## What's included
- Next.js (App Router) full-stack app
- Tailwind CSS UI, responsive dashboard and pages
- Assets CRUD APIs (MongoDB via Mongoose)
- Users API and mock Azure sync (imports from `public/seed/mock-azure.json`)
- QR scanning page using `html5-qrcode`\n- CSV import wizard and bulk import API (`/api/assets/bulk`)\n- Printable QR label generation (open & print/save-as-PDF)
- Dark/Light theme toggle (top-left)
- Asset sample images in `/public/images`
- Simple role-based demo auth (choose role on /signin)
- Seed script to populate demo data

## Quickstart (local)
1. Extract project and `cd` into it.
2. Copy `.env.example` to `.env.local` and set `MONGODB_URI`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Seed demo data (optional):
   ```bash
   npm run seed
   ```
5. Run dev server:
   ```bash
   npm run dev
   ```
6. Visit `http://localhost:3000` (or `http://localhost:3000/signin` to choose Admin/Staff view).
7. In Settings, run **Run mock sync** to import seeded Azure data.

## Demo script (short)
1. Open Dashboard — point out totals and charts.
2. Go to Assets — show list, search, and filter.
3. Open an Asset detail — view owner, history, image, and QR code field.
4. Go to Scan — click **Open Camera** and scan a QR (or use manual input) to find an asset.
5. Go to Users — show synced users from mock Azure.
6. Settings — run mock sync to import seeded devices & users.

## Contact (for demo & questions)
**Email:** dev.naeem.fr@gmail.com  
**WhatsApp:** https://wa.me/8801316093745

---
This demo intentionally uses a simple local auth stub for quick demos. For production, integrate NextAuth with Azure AD and secure API routes using proper RBAC.


## Docker Compose (full stack, local MongoDB)

To run the demo with Docker (includes MongoDB):

```bash
# build and start services
docker-compose up --build -d
# view logs
docker-compose logs -f app
# open http://localhost:3000
```

To stop and remove containers:

```bash
docker-compose down
```
