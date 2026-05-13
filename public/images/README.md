# /public/images/

Place any static images here (OG image, favicon, etc.).

Recommended:
- `og-image.jpg` — 1200×630 for social sharing
- `favicon.ico` or `favicon.png`

To add a favicon, place it here and reference it in `app/layout.tsx`:
```tsx
export const metadata: Metadata = {
  icons: { icon: '/images/favicon.png' },
  openGraph: {
    images: [{ url: '/images/og-image.jpg' }],
  },
};
```
