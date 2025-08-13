import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Case.module.css";

const Case = ({
  title,
  summary,
  category,
  date,
  client,
  image,
  tags,
  slug,
  featured = false,
}) => {
  return (
    <Link href={`/cases/${slug}`} className={styles.caseCard}>
      {image && (
        <div className={styles.imageContainer}>
          <Image
            src={image}
            alt={title}
            width={400}
            height={250}
            className={styles.image}
          />
          {featured && <div className={styles.featuredBadge}>Featured</div>}
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.category}>{category}</span>
          <span className={styles.date}>
            {new Date(date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
            })}
          </span>
        </div>

        <h3 className={styles.title}>{title}</h3>
        <p className={styles.summary}>{summary}</p>

        {client && <p className={styles.client}>Client: {client}</p>}

        {tags && tags.length > 0 && (
          <div className={styles.tags}>
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className={styles.tag}>+{tags.length - 3} more</span>
            )}
          </div>
        )}

        <div className={styles.readMore}>Read Case Study →</div>
      </div>
    </Link>
  );
};

export default Case;
