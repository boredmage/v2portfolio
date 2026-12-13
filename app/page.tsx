"use client";
import Head from "../extras/head";
import { CONTACT } from "@/lib/constants";

export default function Home() {
  return (
    <>
      <Head>
        <title>Qudusayo</title>
        <meta
          name="description"
          content="Hello there, I'm Qudusayo. I'm a full-stack developer."
        />
      </Head>
      <main
        className="bg-right bg-no-repeat bg-contain h-full bg-theme-background flex items-center md:h-[90.5%] md:mt-14 mt-0"
        style={{ 
          backgroundImage: "url('/bg-blur.svg')",
          backgroundSize: 'contain',
          backgroundPosition: 'right',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="m-auto md:w-3/4 w-11/12">
          <div className="text-[#e5e9f0]">
            <span className="md:text-sm">Hi all. I am</span>
            <h1 className=" text-[4em] my-0.5 -mt-1.5">Qudusayo</h1>
            <h2 className="text-[#4d5bce] text-2xl">
              &gt; Full-stack developer
            </h2>
          </div>

          <div className=" mt-20">
            <span className="text-textColor md:text-sm">
              {`//`} find my profile on Github:
            </span>
            <p className="text-white md:text-sm">
              <span className="text-[#4d5bce]">const</span>{" "}
              <span className="text-[#43d9ad]">githubLink</span> ={" "}
              <span className="text-[#e99287]">
                &quot;
                <a
                  target="_blank"
                  href={CONTACT.GITHUB}
                  rel="noreferrer"
                >
                  {CONTACT.GITHUB}
                </a>
                &quot;
              </span>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
