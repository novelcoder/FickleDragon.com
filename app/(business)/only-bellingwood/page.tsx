import type { Metadata } from "next";
import Image from "next/image";
import { SITE_NAME } from "@/config/seo.mjs";
import styles from "./only-bellingwood.module.css";

// Unmodified original (1536×1024 PNG, "Golden Homecoming at the Old
// Schoolhouse") in the public SiteImages Appwrite bucket. next/image sends it
// through the Next.js optimizer, so each screen gets a resized AVIF/WebP.
const HERO_IMAGE = {
  src: "https://sfo.cloud.appwrite.io/v1/storage/buckets/SiteImages/files/only-bellingwood-hero/view?project=6a0b4638002a71c2b8ec",
  width: 1536,
  height: 1024,
  alt: "A golden dog trots up a gravel lane toward a glowing red-brick schoolhouse home on an autumn evening, a tuxedo cat on the porch rail, two black Percheron horses grazing beside a red barn, and a plaid blanket and steaming mug on the farm gate.",
};

const TITLE = "Just Bellingwood";
const DESCRIPTION =
  "Got it: from now on you'll receive only Bellingwood news, with new Bellingwood books and news from around town.";

// Email-campaign destination: kept out of search, the sitemap, and the nav.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/only-bellingwood" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    url: "/only-bellingwood",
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

export default function OnlyBellingwoodPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero} aria-labelledby="only-bellingwood-heading">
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
          <p className={styles.eyebrow}>Got it</p>
          <h1 id="only-bellingwood-heading">Just Bellingwood. Welcome home.</h1>
          <p className={styles.intro}>
            Thank you for letting us know. From now on, the only news
            you&apos;ll receive from us is Bellingwood news: nothing else, just
            Bellingwood.
          </p>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.expect} aria-labelledby="expect-heading">
          <h2 id="expect-heading">What you&apos;ll hear about</h2>
          <ul>
            <li>
              <strong>New Bellingwood books.</strong> Release days, preorders,
              and the occasional sneak peek.
            </li>
            <li>
              <strong>News from around town.</strong> What&apos;s happening in
              Bellingwood and the people who call it home.
            </li>
          </ul>
          <p>That&apos;s it. Bellingwood news, and only Bellingwood news.</p>
        </section>

        <section className={styles.explore} aria-labelledby="explore-heading">
          <div className={styles.exploreHeading}>
            <p className={styles.eyebrowWarm}>While you wait</p>
            <h2 id="explore-heading">Come sit a spell in Bellingwood.</h2>
          </div>
          <div className={styles.cards}>
            <article className={styles.card}>
              <p className={styles.cardEyebrow}>Small-town Iowa</p>
              <h3>Bellingwood</h3>
              <p>
                Wander back into the little town where neighbors become family,
                the coffee is always on, and there is always room for one more
                at the table.
              </p>
              <a href="https://bellingwoodbooks.com">Visit bellingwoodbooks.com</a>
            </article>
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
