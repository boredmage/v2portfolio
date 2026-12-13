import Head from "@/extras/head";
import { FIGURE_IT_OUT } from "@/lib/constants";
import { env } from "@/lib/env";
import FigureItOut from "./figure-it-out";

export default function Page() {
  return (
    <>
      {/* The share image itself comes from opengraph-image.tsx in this folder. */}
      <Head defaultCard={false}>
        <title>Figure it out - Qudusayo</title>
        <meta name="description" content={FIGURE_IT_OUT.DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Qudusayo" />
        <meta property="og:title" content={FIGURE_IT_OUT.TITLE} />
        <meta property="og:description" content={FIGURE_IT_OUT.DESCRIPTION} />
      </Head>
      <div>
        <FigureItOut formId={env.FORMSPREE_ID} />
      </div>
    </>
  );
}
