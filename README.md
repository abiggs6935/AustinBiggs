# Shareable iMessage Renovation Plan

This project packages your floor-plan React component into a mobile-friendly web app that can be sent via iMessage and opened by friends/family.

## Run locally

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173>.

## Share over iMessage

1. Deploy this folder as a static site (Vercel, Netlify, GitHub Pages, or Cloudflare Pages).
2. Copy the public URL.
3. Paste the URL in iMessage.
4. Recipients can tap the link and interact with room selection, layer filters, and details.

The app also includes a **Share to iMessage** button that uses the native share sheet on iPhone.
