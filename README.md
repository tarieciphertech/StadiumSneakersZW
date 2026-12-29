# Stadium Sneakers ZW

Premium independent sneaker retailer website for Stadium Sneakers ZW, Belgravia, Harare.

## Stack

- Static HTML, CSS and JavaScript
- Node.js build script (no runtime framework or database)
- GitHub Actions → GitHub Pages
- Custom domain: https://stadiumsneakers.synexistech.co.zw/

## Local development

Node.js 22+

```bash
npm run build
python3 -m http.server 8080 -d dist
```

## Updating the catalogue

The current rotation cards are explicitly labelled as editorial style inspiration, not live stock. Replace them with confirmed product details, real product photographs, sizes, prices and availability only after the store supplies that information. Search and category filters are already wired.

## WhatsApp

Store WhatsApp: 077 524 8275. Click-to-chat uses Zimbabwe international format 263775248275.

## Deployment

The workflow at `.github/workflows/deploy.yml` builds the static site and deploys `dist/` to GitHub Pages on every push to `main`. The `public/CNAME` file preserves the custom domain.

GitHub repository: https://github.com/tarieciphertech/StadiumSneakersZW
