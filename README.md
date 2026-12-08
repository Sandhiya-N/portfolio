# Sandhiya N — Portfolio

A Next.js (App Router) portfolio site: Hero, About, Skills, Experience,
Projects, Certifications, Contact, and Footer.

## Getting started

```bash
npm install
npm run dev
```





Open http://localhost:3000 to view it.

Build for production:

```bash
npm run build
npm start
```

## Before you deploy — replace placeholders

A few things were filled in with placeholder content since exact details
weren't provided. Update these before publishing:

1. **`public/resume.pdf`** — currently a placeholder PDF. Replace it with
   your real resume (keep the filename `resume.pdf`, or update the links in
   `Navbar.jsx`, `Hero.jsx`, and `Contact.jsx` if you rename it).
2. **`public/projects/*.png`** — currently generated placeholder cards.
   Replace with real screenshots of PulseRoom, the Event Management System,
   the AI Voice Agent, and the Skill Gap Analyzer (same filenames, ideally
   4:3, e.g. 800×600).
3. **`app/components/Contact.jsx`** — update the email address and confirm
   your LinkedIn/GitHub URLs.
4. **`app/components/Hero.jsx`** — update the GitHub/LinkedIn URLs in the
   hero buttons.
5. **`app/components/Experience.jsx`** — add your real company name and
   exact dates for the internship.
6. **`app/components/Certifications.jsx`** — swap in your actual
   certifications and issuers, or remove the section (and its link in
   `Navbar.jsx`) if not applicable yet.
7. **`app/components/Projects.jsx`** — update the `demo` and `code` links
   for each project to your live URLs and GitHub repos.
8. **`app/layout.js`** — update the metadata description if anything above
   changes.

## Structure

```
app/
  components/       All section components
  globals.css        Design tokens + all styling
  layout.js          Root layout, fonts, metadata
  page.js            Assembles the page from components
public/
  resume.pdf
  projects/          Project preview images
```

## Deploying

This is a standard Next.js app, so it deploys as-is to Vercel, Netlify, or
any Node hosting. On Vercel: push to GitHub, import the repo, and deploy —
no extra configuration needed.
