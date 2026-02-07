# Tukang Es — React Landing Page

Project landing page for "Tukang Es" — a minimal, attractive React landing page showcasing Indonesian cold drinks.

Features
- Built with Vite + React 18
- Product list fetched from Contentful using the official `contentful` SDK
- AIDA-based copywriting and minimal flat design
- FontAwesome icons

Setup
1. Copy `.env.example` to `.env.local` and set your Contentful credentials:

   VITE_CONTENTFUL_SPACE_ID=5m7sajx2m0mo
   VITE_CONTENTFUL_ACCESS_TOKEN=lfO0wbfWnvGilPgOWjl43gDgBzRhtPjcsrwvHddyass

   NOTE: Do not commit `.env.local` to git and avoid putting secrets in documentation or public repos.

2. Install dependencies:

   npm install

3. Start dev server:

   npm run dev

Contentful
- Content Type: `tukangEs`
- Fields used: `name`, `description`, `price`, `category`, `featured`, `image`

Design notes
- Keep sections minimal: Hero, Why, Product List, CTA, Social Proof, Footer
- CTA buttons link to WhatsApp prefill to 085220648892

License: MIT
