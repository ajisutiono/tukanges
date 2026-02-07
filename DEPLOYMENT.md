EdgeOne / Deployment checklist

1) Set environment variables (BUILD TIME)

- In your EdgeOne project, open **Build & Deploy** → **Project Settings** / **Environment Variables** (or similar section).
- Add the following variables for the **Production** environment (these are required at build time):
  - VITE_CONTENTFUL_SPACE_ID = 5m7sajx2m0mo
  - VITE_CONTENTFUL_ACCESS_TOKEN = <your_contentful_delivery_token>

Important: These must be available during the build step. EdgeOne will use them when running `npm run build`.

2) Trigger redeploy

- After setting env vars, trigger a new deployment (use the Re-deploy button or push a small commit).
- Build should now pass the `prebuild` check (script `scripts/check-env.js`) and proceed to `vite build`.

3) Verify uploaded files

- In Build Summary, click `assets/` then click `View` for each asset to confirm they are present.
- Important URLs to check (replace <your-domain> with the project preview URL):
  - https://<your-domain>/
  - https://<your-domain>/assets/index-<hash>.js
  - https://<your-domain>/assets/index-<hash>.css

4) Quick checks using curl (from your terminal):

- Fetch index.html:
  curl -sS https://<your-domain>/ -L -o /tmp/site.html && head -n 60 /tmp/site.html

- HEAD request for assets (should return 200):
  curl -I https://<your-domain>/assets/index-<hash>.js
  curl -I https://<your-domain>/assets/index-<hash>.css

5) If assets still return 404

- Confirm that the filenames listed in Build Summary match the ones referenced in the served index.html.
- If the index references `/assets/...` but Build Summary uploaded `assets/...` (or vice versa), the path is relative vs absolute mismatch — try re-deploy after ensuring `vite.config.js` includes `base: './'` (already set in this project).
- If files are present in Build Summary but 404 on domain, try purging / invalidating CDN cache in EdgeOne or contact EdgeOne support with the deployment ID and example requests.

6) Debugging help

- If you want, push a small change (e.g., update README) and I'll re-check the live site (curl + asset HEADs) and examine console errors for you.

