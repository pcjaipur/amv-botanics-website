AMV BOTANICS SEO - PHASE 1

Files to replace/add in your existing project:
1. Replace index.html with the supplied index.html.
2. Replace src/components/Hero.jsx.
3. Replace src/components/About.jsx.
4. Replace src/components/ProductMarquee.jsx.
5. Add public/robots.txt.
6. Add public/sitemap.xml.

Important checks before publishing:
- This setup uses https://amvbotanics.com as the canonical domain. Confirm this is your preferred final domain (not www).
- Company establishment year 2007 and manufacturing since 2008 are based on the information you supplied. Confirm both are accurate.
- The address and phone are copied from your existing Footer.jsx. Confirm they are current and publicly correct.
- The homepage sitemap currently contains only the homepage because your supplied project currently renders a single-page site with section anchors, not separate crawlable page URLs. We will add individual page URLs only after creating those pages/routes.
- The product list is a selected set of names already present in your code; confirm product names and current availability.
- No certification claims were added to structured data. Verify certificates and validity before publishing certification claims.

Test after copying:
1. npm run build
2. npm run dev
3. Open http://localhost:5173 and test Home, About, Products, Quality and Contact navigation.
4. After deployment, check https://amvbotanics.com/robots.txt and https://amvbotanics.com/sitemap.xml
