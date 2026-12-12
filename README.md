# AVANDRA TECHNOLOGIES — Corporate Website

Corporate Single Page Application (SPA) built with **React**, **Vite**, **Tailwind CSS**, JSON-driven content management, and a **Vercel Serverless Function** powered by the **Resend** email API.

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, Lucide Icons, Montserrat (`@fontsource/montserrat`)
- **Content Management:** Static JSON files in `src/data/` (no database required)
- **Backend API:** Vercel Serverless Function (`api/contact.js`)
- **Enquiry Database:** [Supabase](https://supabase.com) (stores Contact / Quote enquiries)
- **Email Delivery (Optional):** [Resend](https://resend.com)
- **Hosting:** Vercel

---

## Project Structure

```text
├── api/
│   └── contact.js              # Vercel Serverless Function (Supabase storage + optional Resend email)
├── supabase/
│   └── schema.sql              # SQL schema to create the public.enquiries table
├── public/
│   ├── images/
│   │   ├── logo/               # Transparent PNG & SVG brand logos and icon
│   │   └── projects/           # Project thumbnails and placeholder SVG
│   ├── apple-touch-icon.png
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── components/             # Reusable UI components (Header, Footer, Cards, ContactForm)
│   ├── data/
│   │   ├── company.json        # Company email, phone, address, social links
│   │   ├── services.json       # Service cards & offerings
│   │   ├── projects.json       # Portfolio items
│   │   └── testimonials.json   # Genuine client testimonials
│   ├── hooks/                  # Scroll reveal & active section hooks
│   ├── sections/               # Page sections (Hero, About, Services, WhyChooseUs, Projects, Testimonials, Contact)
│   ├── styles/                 # Brand CSS variables and Tailwind entry
│   ├── utils/                  # Smooth scroll & icon mapping helpers
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Running Locally

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

### 3. Start the Development Server

- **Frontend only (Vite):**
  ```bash
  npm run dev
  ```
- **Full stack including `/api/contact` serverless function (recommended when testing the contact form locally):**
  ```bash
  npx vercel dev
  ```

### 4. Production Build

```bash
npm run build
npm run preview
```

---

## Managing Content via JSON

All dynamic site content lives in `src/data/` and can be updated without editing React components.

### Updating Company Details (`src/data/company.json`)

Edit `src/data/company.json` to update the displayed email, phone, address, or social media URLs. Empty fields (`""`) are automatically hidden in the UI.

```json
{
  "name": "AVANDRA TECHNOLOGIES",
  "email": "admin@avandraengineering.com",
  "phone": "+1 (555) 123-4567",
  "address": "123 Business Avenue, Suite 100",
  "socialLinks": {
    "facebook": "",
    "instagram": "",
    "linkedin": "https://www.linkedin.com/company/your-company",
    "youtube": ""
  }
}
```

### Updating Projects (`src/data/projects.json`)

Add or edit entries in `src/data/projects.json`. Supported categories for filtering are:
- `Website Development`
- `E-commerce`
- `Web Applications`
- `Digital Marketing`

```json
[
  {
    "id": 1,
    "title": "Project Name",
    "category": "Web Applications",
    "description": "Short project description.",
    "image": "/images/projects/project-webapp.svg",
    "technologies": ["React", "Node.js", "REST API"],
    "projectUrl": "https://example.com",
    "featured": true
  }
]
```

- Place custom WebP/PNG thumbnails in `public/images/projects/` and reference them as `/images/projects/your-image.webp`.
- Leave `"projectUrl": ""` if no public URL is available — the **View Project** button is automatically hidden.

### Updating Testimonials (`src/data/testimonials.json`)

Add verified client testimonials to `src/data/testimonials.json`. When the array is empty (`[]`), the section displays a clean fallback message without invented quotes.

```json
[
  {
    "id": 1,
    "name": "Client Name",
    "designation": "Managing Director",
    "company": "Client Company",
    "message": "Verified testimonial quote.",
    "image": "",
    "rating": 5
  }
]
```

- Set `"rating": null` if no rating should be displayed.
- Leave `"image": ""` to display an initials badge automatically.

---

## Configuring Supabase (Contact & Quote Enquiries)

Static site data (`services`, `projects`, `testimonials`, `company`) stays in `src/data/*.json`, while **Get a Quote / Contact Us** submissions are saved to Supabase in `public.enquiries`.

1. Create a Supabase project (or add the **Supabase** integration from your **Vercel Dashboard → Storage / Marketplace**).
2. Open the **SQL Editor** in Supabase and run the script from `supabase/schema.sql` to create the `enquiries` table with Row Level Security enabled.
3. In your Vercel project dashboard (**Settings → Environment Variables**), ensure these are set (auto-populated if connected via Vercel Storage):

| Variable | Description | Example |
| --- | --- | --- |
| `SUPABASE_URL` | Your Supabase project URL | `https://xxxx.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role secret key (server-side only) | `eyJhbGciOi...` |

> **Security Note:** Never prefix `SUPABASE_SERVICE_ROLE_KEY` with `VITE_`. It is only read server-side inside `api/contact.js`.

You can view and manage incoming enquiries anytime from **Supabase Dashboard → Table Editor → `enquiries`**.

---

## Configuring Resend & Vercel Environment Variables (Optional Email Alerts)

If you also want email notifications delivered via Resend alongside Supabase storage:

1. Create an account at [resend.com](https://resend.com) and generate an API key.
2. Add and verify your sending domain in the Resend dashboard (required for production email delivery to arbitrary recipient addresses).
3. In your Vercel project dashboard (**Settings → Environment Variables**), configure:

| Variable | Description | Example |
| --- | --- | --- |
| `RESEND_API_KEY` | Your Resend secret API key (optional if using Supabase only) | `re_xxxxxxxxxxxxx` |
| `CONTACT_EMAIL` | Destination inbox for website enquiries | `admin@avandraengineering.com` |
| `FROM_EMAIL` | Verified sender address in Resend | `Avandra Technologies <noreply@yourdomain.com>` |

> **Security Note:** Never prefix `RESEND_API_KEY` with `VITE_`. It is only read server-side inside `api/contact.js`.

---

## Deploying to Vercel

### Option A: Git Integration (Recommended)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Vercel automatically detects Vite (`npm run build` → `dist/`) and the `/api/contact` serverless function.
4. Add `RESEND_API_KEY`, `CONTACT_EMAIL`, and `FROM_EMAIL` under **Environment Variables** and click **Deploy**.

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```
