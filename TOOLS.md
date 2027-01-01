# Tools

| Tool | Used for | Status | Cost |
| --- | --- | --- | --- |
| React, React Router, Vite, Sass | The site | In use | Free |
| GitHub Actions | Build check on pull requests | In use | Free within the private-repo allowance |
| Node.js 22 (`.nvmrc`) | Build and scripts | In use | Free |
| OpenSpec | Specs and planned changes | In use | Free |
| Firebase (Firestore) | Ad data | In use; `scripts/push-ads.js` writes to it; also holds ads readers send in, until reviewed | Free Spark plan |
| `sharp` | Makes the home page's small pictures | In use | Free |
| `firebase-admin` | Writes ads to the database from this computer | In use | Free |
| Cloudinary | Images | In use, `scripts/upload-photos.js`, folder `adstalgia` | Free plan |
| Google Analytics | Page views and time spent | Proposed | Free |
| Formspree | Contact form messages, through the shared `public/contact-form.js` | In use | Free plan, 50 messages a month across all sites |
