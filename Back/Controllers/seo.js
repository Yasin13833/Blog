import { catchAsync } from "vanta-api";
import Product from "../Models/ProductMd.js";
import ProductCategory from "../Models/ProductCategoryMd.js";


const BASE_URL = "https://servatafrinanab.com";

const formatDate = (date) => {
  if (!date) return new Date().toISOString().split("T")[0];
  return new Date(date).toISOString().split("T")[0];
};

export const getSitemap = catchAsync(async (req, res) => {
  const [products, categories] = await Promise.all([
    Product.find({ isPublished: true }).select("_id updatedAt").lean(),
    ProductCategory.find({ isPublished: true }).select("_id updatedAt").lean(),
  ]);

  const staticPages = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/products", changefreq: "weekly", priority: "0.9" },
    { path: "/categories", changefreq: "weekly", priority: "0.8" },
    { path: "/about", changefreq: "monthly", priority: "0.5" },
    { path: "/contact", changefreq: "monthly", priority: "0.6" },
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const page of staticPages) {
    xml += `  <url>\n`;
    xml += `    <loc>${BASE_URL}${page.path}</loc>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += `  </url>\n`;
  }

  for (const cat of categories) {
    xml += `  <url>\n`;
    xml += `    <loc>${BASE_URL}/detail-categories/${cat._id}</loc>\n`;
    xml += `    <lastmod>${formatDate(cat.updatedAt)}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.8</priority>\n`;
    xml += `  </url>\n`;
  }

  for (const prod of products) {
    xml += `  <url>\n`;
    xml += `    <loc>${BASE_URL}/detail-product/${prod._id}</loc>\n`;
    xml += `    <lastmod>${formatDate(prod.updatedAt)}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.7</priority>\n`;
    xml += `  </url>\n`;
  }

  xml += `</urlset>`;

  res.status(200).type("application/xml").send(xml);
});