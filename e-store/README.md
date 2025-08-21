# 🛒 E‑Store (Frontend Only) — Angular

## Overview
E‑Store Frontend is a single‑page e‑commerce web app built with **Angular**.  
It provides product browsing, search & filtering, cart management, authentication flows, and an order history UI.  
This repository contains **only the client side** and is designed to communicate with a REST API backend.

> 🙏 Originally bootstrapped by **@ibrahimalsamarrae** — thanks for the foundation. This frontend is being continued and improved.

---

## Features
- Responsive Angular UI (desktop & mobile)
- Product listing, search, sorting, and filters
- Product details page
- Cart add/update/remove, persisted in storage
- Auth flows (login/register) and protected routes
- Profile & Orders pages (enabled when backend is available)
- Error handling, loading states, and route guards

---

## Tech Stack
- **Angular** (Angular CLI, Router, HttpClient)
- **TypeScript**, **SCSS**
- **RxJS** for reactive data flows

---

## Prerequisites
- **Node.js** (LTS recommended)
- **Angular CLI**
  ```bash
  npm i -g @angular/cli
  ```

---

## Getting Started
```bash
# Clone and enter the frontend repo
git clone https://github.com/<your-username>/<your-frontend-repo>.git
cd <your-frontend-repo>

# Install dependencies
npm install

# Start the dev server
ng serve -o
# App runs at http://localhost:4200
```

---

## Configuration (API base URL)
Set the backend API base URL in Angular environments.

**`src/environments/environment.ts`**
```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:5000/api/v1'
};
```

**`src/environments/environment.prod.ts`**
```ts
export const environment = {
  production: true,
  apiBaseUrl: 'https://your-backend-domain.com/api/v1'
};
```

Use it in services:
```ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private base = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}
  list(params?: any) {
    return this.http.get(`${this.base}/products`, { params });
  }
}
```

---

## NPM Scripts
```bash
npm start           # ng serve
npm run build       # production build
npm test            # unit tests (if configured)
npm run lint        # linting (if configured)
```

---

## Build & Deploy
Create an optimized production build:
```bash
ng build --configuration production
```

Host the contents of `dist/<project-name>/` on any static host (Netlify, Vercel, Firebase Hosting, Nginx, etc.).

**GitHub Pages tip:** if deploying to `<user>.github.io/<repo>` set a base href:
```bash
ng build --configuration production --base-href "/<repo>/"
```

---

## Contributing
PRs are welcome. For significant changes, open an issue first to discuss your idea.

---

## Acknowledgments
- Original work and inspiration by **@ibrahimalsamarrae**.
- Thanks to the Angular community for great tooling and docs.
