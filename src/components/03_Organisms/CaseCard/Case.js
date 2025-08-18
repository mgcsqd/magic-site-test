import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Case.module.css";
import Tag from "@/components/01_Atoms/Tag/Tag";
import Button from "@/components/01_Atoms/Button/Button";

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

        {/* {client && <p className={styles.client}>Client: {client}</p>} */}

        {/* {tags && tags.length > 0 && (
          <div className={styles.tags}>
            {tags.slice(0, 3).map((tag) => (
              <Tag key={tag} className={styles.tag}>
                {tag}
              </Tag>
            ))}
            {tags.length > 3 && (
              <Tag className={styles.tag}>+{tags.length - 3} more</Tag>
            )}
          </div>
        )} */}

        <Button className={styles.readMore} variant="accent" type="button">
          Read Case Study
        </Button>
      </div>

      {image && (
        <div className={styles.imageContainer}>
          <Image
            src={image}
            alt={title}
            width={400}
            height={250}
            className={styles.image}
          />
          {/* {featured && <div className={styles.featuredBadge}>Featured</div>} */}
        </div>
      )}
    </Link>
  );
};

export default Case;
