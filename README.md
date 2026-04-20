# Portfolio Frontend

Frontend-only React + Vite portfolio application.

## Requirements

- Node.js 18+ (Node.js 20 recommended)
- npm

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Build output is generated in `dist/`.

## Environment variables

Copy `.env.example` to `.env` (or configure in your hosting platform):

```bash
cp .env.example .env
```

- `VITE_API_BASE`: backend base URL used by AI endpoints (example: `https://api.yourdomain.com`)

## Deploy to AWS

This app can be deployed as a static site to:

- AWS Amplify Hosting (recommended easiest setup)
- S3 + CloudFront

### AWS Amplify (recommended)

1. Connect this GitHub repository in Amplify.
2. Keep build command as `npm run build`.
3. Set output directory to `dist`.
4. Add environment variable `VITE_API_BASE` in Amplify environment settings.
5. Deploy.

### S3 + CloudFront

1. Run `npm run build`.
2. Upload `dist/` contents to your S3 bucket.
3. Configure CloudFront distribution with that bucket as origin.
4. Add error document routing to `index.html` for SPA paths.
5. Set `VITE_API_BASE` before build.
