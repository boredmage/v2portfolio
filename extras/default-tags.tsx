import { CONTACT } from "@/lib/constants";

export default function DefaultTags({
  defaultCard = true,
}: {
  // Pass false on a page that sets its own share title, description and image.
  defaultCard?: boolean;
}) {
  return (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="preload" href="/bg-blur.svg" as="image" fetchPriority="high" />
      <link href="/favicon.ico" rel="shortcut icon" />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon-16x16.png"
      />
      {defaultCard ? (
        <>
          <meta name="twitter:title" content="Qudusayo" />
          <meta
            name="twitter:description"
            content="Hello there, I'm Qudusayo. I'm a full-stack developer."
          />
          <meta
            name="twitter:image:src"
            content="/android-chrome-512x512.png"
          />
          <meta
            name="twitter:image:alt"
            content="Check what Qudusayo is doing"
          />
        </>
      ) : null}
      <meta name="twitter:creator" content={CONTACT.X_HANDLE} />
      <meta name="twitter:site" content={CONTACT.X_HANDLE} />
    </>
  );
}
