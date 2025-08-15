import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getAllCaseSlugs, getCaseBySlug, markdownToHtml } from "@/lib/cases";
import styles from "./page.module.css";

export async function generateStaticParams() {
  const slugs = getAllCaseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const caseData = getCaseBySlug(slug, ["title", "summary"]);

  if (!caseData) {
    return {
      title: "Case Not Found",
    };
  }

  return {
    title: `${caseData.title} | Cases`,
    description: caseData.summary,
  };
}

export default async function CasePage({ params }) {
  const { slug } = await params;
  const caseData = getCaseBySlug(slug, [
    "title",
    "summary",
    "date",
    "category",
    "client",
    "duration",
    "image",
    "tags",
    "content",
    "slug",
  ]);

  if (!caseData) {
    notFound();
  }

  const contentHtml = await markdownToHtml(caseData.content || "");

  return (
    <article className={styles.caseArticle}>
      {/* Hero Section */}
      <div className={styles.hero}>
        {caseData.image && (
          <div className={styles.heroImage}>
            <Image
              src={caseData.image}
              alt={caseData.title}
              width={600}
              height={400}
              className={styles.image}
            />
          </div>
        )}
        <div className={styles.heroContent}>
          <div className={styles.metadata}>
            <span className={styles.category}>{caseData.category}</span>
            <span className={styles.date}>
              {new Date(caseData.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <h1 className={styles.title}>{caseData.title}</h1>
          <p className={styles.summary}>{caseData.summary}</p>

          {/* Project Details */}
          <div className={styles.details}>
            {caseData.client && (
              <div className={styles.detail}>
                <strong>Client:</strong> {caseData.client}
              </div>
            )}
            {caseData.duration && (
              <div className={styles.detail}>
                <strong>Duration:</strong> {caseData.duration}
              </div>
            )}
            {caseData.tags && caseData.tags.length > 0 && (
              <div className={styles.detail}>
                <strong>Technologies:</strong>
                <div className={styles.tags}>
                  {caseData.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div
          className={styles.markdownContent}
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </div>

      {/* Navigation */}
      <div className={styles.navigation}>
        <Link href="/cases" className={styles.backLink}>
          ← Back to Cases
        </Link>
      </div>
    </article>
  );
}
  