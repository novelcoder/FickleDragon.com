import type { Metadata } from "next";
import Image from "next/image";
import { SITE_NAME } from "@/config/seo.mjs";
import styles from "./opt-in-jamie.module.css";

// Unmodified original (1536×1024 PNG, "Lakeside Twilight Beneath a Ringed
// Planet") in the public SiteImages Appwrite bucket. next/image sends it
// through the Next.js optimizer, so each screen gets a resized AVIF/WebP.
const HERO_IMAGE = {
  src: "https://sfo.cloud.appwrite.io/v1/storage/buckets/SiteImages/files/opt-in-jamie-hero/view?project=6a0b4638002a71c2b8ec",
  width: 1536,
  height: 1024,
  alt: "At autumn twilight, a curly brown dog sits on a lakeside dock beside a brass telescope, watching a friendly silver-and-copper spaceship glide over the water, while a ringed planet rises above a glowing brick house with a tuxedo cat on its porch rail and a bench with a plaid blanket, books, a mug and a lantern.",
};

const TITLE = "The porch light's on, and so are the stars";
const DESCRIPTION =
  "You're in for all the cozy news from Bellingwood and Jamie (as Mac Worden), plus Jamie McFarlane's science fiction.";

// Email-campaign destination: kept out of search, the sitemap, and the nav.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/opt-in-jamie" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    url: "/opt-in-jamie",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [
      {
        url: HERO_IMAGE.src,
        width: HERO_IMAGE.width,
        height: HERO_IMAGE.height,
        type: "image/png",
        alt: HERO_IMAGE.alt,
      },
    ],
  },
};

const destinations = [
  {
    name: "Bellingwood",
    href: "https://bellingwoodbooks.com",
    label: "Visit bellingwoodbooks.com",
    eyebrow: "Small-town Iowa",
    text: "Wander back into the little town where neighbors become family, the coffee is always on, and there is always room for one more at the table.",
  },
  {
    name: "Mac Worden",
    href: "https://macworden.com",
    label: "Visit macworden.com",
    eyebrow: "Jack and Cocoa Mysteries",
    text: "Snowy small towns, sharp cases, and a very good dog. These are mysteries for the nights you want to stay up just one more chapter.",
  },
  {
    name: "Jamie McFarlane",
    href: "https://jamiemcfarlane.com",
    label: "Visit jamiemcfarlane.com",
    eyebrow: "Science fiction adventure",
    text: "Big universes, working crews, and found families. These are long-running adventures among the stars, with plenty of heart along the way.",
  },
];

export default function OptInJamiePage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero} aria-labelledby="opt-in-jamie-heading">
        <div className={styles.heroImage}>
          <Image
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            width={HERO_IMAGE.width}
            height={HERO_IMAGE.height}
            preload
            sizes="(max-width: 1536px) 100vw, 1536px"
          />
        </div>

        <div className={styles.welcome}>
          <p className={styles.eyebrow}>You&apos;re in, for all of it</p>
          <h1 id="opt-in-jamie-heading">
            The porch light&apos;s on, and so are the stars.
          </h1>
          <p className={styles.intro}>
            Welcome to the whole family. You&apos;ll keep getting all the cozy
            news from Bellingwood and Jamie (as Mac Worden), and now
            you&apos;ll hear about Jamie McFarlane&apos;s science fiction too:
            big universes, working crews, and found families out among the
            stars.
          </p>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.expect} aria-labelledby="expect-heading">
          <h2 id="expect-heading">What comes next</h2>
          <ul>
            <li>
              <strong>Cozy news, same as always.</strong> New books from
              Bellingwood and Jamie (as Mac Worden), with small towns, good
              neighbors, and mysteries worth staying up for.
            </li>
            <li>
              <strong>Science fiction from Jamie McFarlane.</strong> Release
              days, preorders, and sneak peeks from Jamie&apos;s adventures
              among the stars.
            </li>
            <li>
              <strong>Little gifts for readers.</strong> Sales, extras, and the
              odd surprise, shared with family first.
            </li>
          </ul>
          <p>
            No flood of email. Just good news when there&apos;s good news to
            share.
          </p>
        </section>

        <section className={styles.explore} aria-labelledby="explore-heading">
          <div className={styles.exploreHeading}>
            <p className={styles.eyebrowWarm}>While you wait</p>
            <h2 id="explore-heading">Three shelves, one big family.</h2>
          </div>
          <div className={styles.cards}>
            {destinations.map((item) => (
              <article className={styles.card} key={item.name}>
                <p className={styles.cardEyebrow}>{item.eyebrow}</p>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <a href={item.href}>{item.label}</a>
              </article>
            ))}
          </div>
        </section>

        <p className={styles.reassure}>
          Changed your mind? Every email has a link to update your choices or
          unsubscribe. No hard feelings. The porch light stays on.
        </p>
      </div>
    </main>
  );
}
