import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import remarkGfm from "remark-gfm";

const casesDirectory = path.join(process.cwd(), "src/content/cases");

export function getAllCaseSlugs() {
  try {
    const fileNames = fs.readdirSync(casesDirectory);
    return fileNames
      .filter((fileName) => fileName.endsWith(".md"))
      .map((fileName) => fileName.replace(/\.md$/, ""));
  } catch (error) {
    console.error("Error reading cases directory:", error);
    return [];
  }
}

export function getAllCases() {
  const slugs = getAllCaseSlugs();
  const cases = slugs
    .map((slug) =>
      getCaseBySlug(slug, [
        "title",
        "summary",
        "date",
        "category",
        "client",
        "featured",
        "image",
        "tags",
        "slug",
      ])
    )
    .filter(Boolean) // Remove null cases
    .sort((case1, case2) => (case1.date > case2.date ? -1 : 1)); // Sort by date, newest first

  return cases;
}

export function getCaseBySlug(slug, fields = []) {
  try {
    const realSlug = slug.replace(/\.md$/, "");
    const fullPath = path.join(casesDirectory, `${realSlug}.md`);

    if (!fs.existsSync(fullPath)) {
      console.error(`Case file not found: ${fullPath}`);
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    const items = {};

    // Ensure only the minimal needed data is exposed
    fields.forEach((field) => {
      if (field === "slug") {
        items[field] = realSlug;
      }
      if (field === "content") {
        items[field] = content;
      }

      if (data[field] !== undefined) {
        items[field] = data[field];
      }
    });

    return items;
  } catch (error) {
    console.error(`Error reading case ${slug}:`, error);
    return null;
  }
}

export async function markdownToHtml(markdown) {
  try {
    const result = await remark()
      .use(remarkGfm) // Support for tables, strikethrough, etc.
      .use(html, { sanitize: false })
      .process(markdown);
    return result.toString();
  } catch (error) {
    console.error("Error converting markdown to HTML:", error);
    return "";
  }
}

export function getFeaturedCases() {
  const allCases = getAllCases();
  return allCases.filter((caseItem) => caseItem.featured);
}

export function getCasesByCategory(category) {
  const allCases = getAllCases();
  return allCases.filter(
    (caseItem) => caseItem.category?.toLowerCase() === category.toLowerCase()
  );
}

export function searchCases(query) {
  const allCases = getAllCases();
  const lowercaseQuery = query.toLowerCase();

  return allCases.filter(
    (caseItem) =>
      caseItem.title?.toLowerCase().includes(lowercaseQuery) ||
      caseItem.summary?.toLowerCase().includes(lowercaseQuery) ||
      caseItem.tags?.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
  );
}
