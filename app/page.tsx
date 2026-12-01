import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@/components/Icons";
import { pageMetadata } from "@/lib/site";
import styles from "./home.module.css";

export const metadata = pageMetadata(
  "Lettres découpées, enseignes LED et signalétique à Saint-Amand-les-Eaux",
  "Créez vos lettres découpées en ligne avec MJ PUB. Découvrez nos enseignes lumineuses, panneaux, signalétique et accessoires à Saint-Amand-les-Eaux.",
  "/",
);

const categories = [
  {
    name: "Lettres découpées",
    image: "/optimized/images/ia-lettres-decoupees.webp",
    alt: "Illustration de lettres découpées en relief",
    href: "/configurateur?style=cut-out",
    action: "Créez vos lettres découpées",
    kind: "featured",
  },
  {
    name: "Enseignes lumineuses",
    image: "/optimized/images/ia-enseignes-lumineuses.webp",
    alt: "Illustration d’une enseigne lumineuse",
    href: "/demande-devis",
    action: "Demander un devis",
    kind: "standard",
  },
  {
    name: "Panneaux et signalétique",
    image: "/optimized/images/ia-panneaux-signaletique.webp",
    alt: "Illustration de panneaux et de signalétique",
    href: "/demande-devis",
    action: "Demander un devis",
    kind: "standard",
  },
  {
    name: "Accessoires",
    image: "/optimized/a1.webp",
    alt: "Accessoires de fixation EASYFIX",
    href: "/accessoires",
    action: "Voir les accessoires",
    kind: "accessories",
  },
] as const;

export default function HomePage() {
  return (
    <section className={`container ${styles.home}`} aria-label="Nos solutions">
      <h1 className={styles.heading}>
        <Link href="/configurateur?style=cut-out" className="button button-primary">
          Créez vos lettres découpées <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
      </h1>
      <div className={styles.grid}>
        {categories.map((category) => (
          <article key={category.name} className={`${styles.card} ${styles[category.kind]}`}>
            <div className={styles.image}>
              <Image
                src={category.image}
                alt={category.alt}
                fill
                priority={category.kind === "featured"}
                sizes={category.kind === "featured" ? "(max-width: 640px) 100vw, 1100px" : "(max-width: 640px) 100vw, 550px"}
              />
            </div>
            <div className={styles.content}>
              <h2>{category.name}</h2>
              <Link className="button button-primary" href={category.href} aria-label={`${category.action} – ${category.name}`}>
                {category.action} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
