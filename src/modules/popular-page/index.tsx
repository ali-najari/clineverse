"use client";

import { FiTrendingUp } from "react-icons/fi";

import CategoryCards from "@/shared/components/cards/category-cards";

import { CATEGORIES } from "./constants";
import PopularPreview from "./components/popular-preview";

import styles from "./styles.module.scss";

const PopularPageModule = () => {
  return (
    <main className={styles.mainWrapper}>
      {/* Introduction */}

      <section className={styles.intro}>
        <div className={styles.introContent}>
          <span className={styles.eyebrow}>
            <FiTrendingUp />
            DISCOVER WHAT`S POPULAR
          </span>

          <h1>
            Popular <span>Now.</span>
          </h1>

          <p>Explore the movies and TV shows capturing everyone`s attention.</p>
        </div>
      </section>

      {/* Main Categories */}

      <section className={styles.categoriesSection}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionEyebrow}>EXPLORE COLLECTIONS</span>

            <h2>Choose Your World</h2>
          </div>

          <span className={styles.sectionDescription}>Movies or TV Shows?</span>
        </div>

        <div className={styles.categoriesGrid}>
          {CATEGORIES.map((category) => (
            <CategoryCards
              key={category.mediaType}
              title={category.title}
              description={category.description}
              eyebrow={category.eyebrow}
              icon={category.icon}
              link={category.link}
              accent={category.accent}
            />
          ))}
        </div>
      </section>

      {/* Popular Snapshot */}

      <section className={styles.snapshotSection}>
        <div className={styles.snapshotHeader}>
          <div>
            <span className={styles.sectionEyebrow}>AUDIENCE FAVORITES</span>

            <h2>Popular Collections</h2>

            <p>A closer look at the most popular movies and TV shows.</p>
          </div>
        </div>

        <PopularPreview mediaType="movie" />

        <PopularPreview mediaType="tv" />
      </section>
    </main>
  );
};

export default PopularPageModule;
