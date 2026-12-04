import type { Metadata } from "next";
import Image from "next/image";
import { SITE_NAME } from "@/config/seo.mjs";
import styles from "./stay-cozy.module.css";

// Unmodified original (1536×1024 PNG) in the public SiteImages Appwrite bucket.
// next/image sends it through the Next.js optimizer, so each screen gets a
// resized AVIF/WebP rather than the 3.4 MB original.
const HERO_IMAGE = {
  src: "https://sfo.cloud.appwrite.io/v1/storage/buckets/SiteImages/files/stay-cozy-hero/view?project=6a0b4638002a71c2b8ec",
  width: 1536,
  height: 1024,
  alt: "A woman and her curly brown dog walk a leafy lakeside path toward a glowing brick house with a wraparound porch on an autumn evening, past a bench with a lantern, a plaid blanket, and a bundle of letters.",
};

const TITLE = "Welcome to the family";
const DESCRIPTION =
  "You're in for all the cozy news from Bellingwood and Jamie (as Mac Worden): new books, small-town stories, and notes from the writing desk.";

// Email-campaign destination: kept out of search, the sitemap, and the nav.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/stay-cozy" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    url: "/stay-cozy",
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
];

export default function StayCozyPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero} aria-labelledby="stay-cozy-heading">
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
          <p className={styles.eyebrow}>You&apos;re in</p>
          <h1 id="stay-cozy-heading">Welcome to the family. Pull up a chair.</h1>
          <p className={styles.intro}>
            Thank you for choosing to stay cozy with us. From now on you&apos;ll
            hear about every new story from both Bellingwood and Jamie (as Mac
            Worden): small towns, good neighbors, mysteries worth staying up
            for, and the people who make a place feel like home.
          </p>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.expect} aria-labelledby="expect-heading">
          <h2 id="expect-heading">What comes next</h2>
          <ul>
            <li>
              <strong>New books first.</strong> Release days, preorders, and the
              occasional sneak peek before anyone else.
            </li>
            <li>
              <strong>Letters from the writing desk.</strong> What&apos;s being
              written, what&apos;s on the porch, and who&apos;s been getting into
              trouble.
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
            <h2 id="explore-heading">Curious? Come have a look around.</h2>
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
