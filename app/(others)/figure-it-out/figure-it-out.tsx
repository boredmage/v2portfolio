"use client";

import React, { useEffect, useRef, useState } from "react";
import { RiLoader4Line, RiMarkdownFill } from "react-icons/ri";

import BoxLayout from "@/layout/BoxLayout/BoxLayout";
import Sidebar from "@/components/Sidebar/Sidebar";
import { CONTACT, FIGURE_IT_OUT } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "error";

type Entries = {
  concept: string;
  why: string;
  name: string;
  email: string;
};

const EMPTY_ENTRIES: Entries = { concept: "", why: "", name: "", email: "" };

// The section's name, kept on one line so it never breaks at its hyphen.
const FiguredOut = () => (
  <span className="whitespace-nowrap">figured-out</span>
);

const STAGES: { name: string; text: React.ReactNode }[] = [
  { name: "send", text: "your concept lands in my inbox." },
  { name: "pick", text: "I choose some. no promises on which." },
  { name: "learn", text: "I go down the rabbit hole." },
  {
    name: "explain",
    text: (
      <>
        I share it publicly, in plain words. it lands in <FiguredOut />.
      </>
    ),
  },
];

const comment = "text-[#7083a0]";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-background";
const field =
  "w-full resize-none rounded-[7px] border border-theme-stroke bg-[#011221] px-3 py-2 text-base text-white transition-shadow duration-200 placeholder:text-[#62748e] focus:shadow-[0_0_0_2px_#607b96]";

/**
 * Types and erases the given phrases, one after the other, while `active`.
 * Starts on the full first phrase, so the server render and anyone who
 * prefers reduced motion get a complete example.
 */
function useTypedPhrases(phrases: string[], active: boolean) {
  const [text, setText] = useState(phrases[0]);
  const progress = useRef({
    phrase: 0,
    length: phrases[0].length,
    erasing: true,
  });

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const state = progress.current;
      const phrase = phrases[state.phrase];

      if (state.erasing) {
        state.length -= 1;
        setText(phrase.slice(0, state.length));
        if (state.length > 0) {
          timer = setTimeout(tick, 22);
          return;
        }
        state.erasing = false;
        state.phrase = (state.phrase + 1) % phrases.length;
        timer = setTimeout(tick, 400);
        return;
      }

      state.length += 1;
      setText(phrase.slice(0, state.length));
      if (state.length < phrase.length) {
        timer = setTimeout(tick, 55);
        return;
      }
      state.erasing = true;
      timer = setTimeout(tick, 2400);
    };

    timer = setTimeout(tick, 2400);
    return () => clearTimeout(timer);
  }, [phrases, active]);

  return text;
}

export default function FigureItOut({ formId }: { formId: string }) {
  const [entries, setEntries] = useState<Entries>(EMPTY_ENTRIES);
  const [status, setStatus] = useState<Status>("idle");
  const conceptRef = useRef<HTMLTextAreaElement>(null);
  const receiptRef = useRef<HTMLDivElement>(null);

  const placeholder = useTypedPhrases(
    FIGURE_IT_OUT.EXAMPLES,
    status !== "sent" && entries.concept === ""
  );

  useEffect(() => {
    if (status === "sent") receiptRef.current?.focus();
  }, [status]);

  const entriesHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.currentTarget;
    setEntries((current) => ({ ...current, [name]: value }));
    if (status === "error") setStatus("idle");
  };

  const reset = () => {
    setEntries(EMPTY_ENTRIES);
    setStatus("idle");
    requestAnimationFrame(() => conceptRef.current?.focus());
  };

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const concept = entries.concept.trim();
    if (!concept) {
      conceptRef.current?.focus();
      return;
    }

    // Empty optional fields are left out: Formspree rejects a blank `email`.
    const data: Record<string, string> = {
      _subject: `Figure it out: ${concept}`,
      concept,
    };
    if (entries.why.trim()) data.why = entries.why.trim();
    if (entries.name.trim()) data.name = entries.name.trim();
    if (entries.email.trim()) data.email = entries.email.trim();

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <BoxLayout
      navTitle="figure-it-out"
      sideBar={
        <Sidebar
          contents={[
            {
              title: "figured-out",
              content: FIGURE_IT_OUT.FIGURED_OUT.length
                ? FIGURE_IT_OUT.FIGURED_OUT.map((entry) => {
                    const external = /^https?:/.test(entry.href);
                    return (
                      <a
                        key={entry.href}
                        href={entry.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                        className={cn(
                          "flex items-start gap-2 rounded-sm p-2 text-foreground transition-colors duration-200 hover:text-white",
                          focusRing
                        )}
                      >
                        <RiMarkdownFill
                          className="mt-1 shrink-0"
                          fill="#607b96"
                        />
                        <span>{entry.title}.md</span>
                      </a>
                    );
                  })
                : [
                    <p key="empty" className={cn("p-2", comment)}>
                      {`//`} nothing here yet. your concept could be the first.
                    </p>,
                  ],
            },
          ]}
        />
      }
    >
      <div className="flex min-h-full flex-col xl:flex-row">
        <section className="flex-1 border-theme-stroke px-5 py-8 md:px-10 md:py-10 xl:border-r">
          <div className="mx-auto max-w-xl">
            <p className={cn("text-sm", comment)}>
              {`//`} {FIGURE_IT_OUT.KICKER}
            </p>
            <h1 className="mt-2 text-4xl leading-tight text-balance text-theme-heading-foreground">
              {FIGURE_IT_OUT.TITLE}
            </h1>
            <p className="mt-3 text-indigo-400">
              &gt; {FIGURE_IT_OUT.TAGLINE}
            </p>

            <div className="mt-8 flex flex-col gap-4 leading-relaxed md:text-sm md:leading-relaxed">
              <p>
                There&apos;s probably something you&apos;ve always wanted to
                understand but never got around to learning. A technical
                concept, an interesting idea, or something that has always
                felt too boring or too confusing to get through.
              </p>
              <p className="text-theme-heading-foreground">Send it my way.</p>
              <p>
                I&apos;ll pick some of them and go learn how they actually
                work. I&apos;ll share what I found in a way that hopefully
                makes it click for you too.
              </p>
              <p>
                The ones I pick get explained publicly, in the <FiguredOut />{" "}
                section of this page.
              </p>
              <p>
                It doesn&apos;t have to be technical. If it&apos;s worth
                understanding, I&apos;m interested.
              </p>
            </div>

            {status === "sent" ? (
              <div
                ref={receiptRef}
                tabIndex={-1}
                role="status"
                className="mt-10 rounded-[7px] border border-theme-stroke bg-[#011221] p-5"
              >
                <p className="text-sm text-emerald-400">{`//`} received</p>
                <h2 className="mt-2 text-2xl text-theme-heading-foreground">
                  Got it.
                </h2>
                <p className="mt-3 leading-relaxed break-words">
                  <span className="text-primary-background">
                    &quot;{entries.concept.trim()}&quot;
                  </span>{" "}
                  is in the pile.
                </p>
                <p className="mt-2 leading-relaxed">
                  If I pick it, the explanation gets published on this page
                  under <FiguredOut />
                  {entries.email.trim()
                    ? ", and I'll email you when it's up."
                    : "."}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className={cn(
                    "mt-5 cursor-pointer rounded-[7px] bg-primitive-slate-600 px-4 py-2 text-theme-heading-foreground transition-colors duration-300 hover:bg-primitive-slate-800",
                    focusRing
                  )}
                >
                  send-another
                </button>
              </div>
            ) : (
              <form onSubmit={submitHandler} className="mt-10 flex flex-col gap-5">
                <div>
                  <label htmlFor="concept" className="mb-2 block text-white">
                    _concept:
                  </label>
                  <textarea
                    ref={conceptRef}
                    id="concept"
                    name="concept"
                    rows={5}
                    required
                    minLength={3}
                    maxLength={300}
                    placeholder={placeholder}
                    value={entries.concept}
                    onChange={entriesHandler}
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="why" className="mb-2 block text-white">
                    _the-confusing-part:{" "}
                    <span className={cn("text-sm", comment)}>
                      {`//`} optional
                    </span>
                  </label>
                  <textarea
                    id="why"
                    name="why"
                    rows={3}
                    maxLength={1000}
                    placeholder="every explanation I find loses me at..."
                    value={entries.why}
                    onChange={entriesHandler}
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="name" className="mb-2 block text-white">
                    _name:{" "}
                    <span className={cn("text-sm", comment)}>
                      {`//`} optional, so I can credit you
                    </span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    placeholder="Ayoola Abdulqudus"
                    value={entries.name}
                    onChange={entriesHandler}
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-white">
                    _email:{" "}
                    <span className={cn("text-sm", comment)}>
                      {`//`} optional, if you&apos;d like me to notify you
                      when it&apos;s published
                    </span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={CONTACT.EMAIL}
                    value={entries.email}
                    onChange={entriesHandler}
                    className={field}
                  />
                </div>
                <button
                  disabled={status === "sending"}
                  className={cn(
                    "flex w-fit cursor-pointer items-center gap-2 rounded-[7px] border-none bg-primary-background px-4 py-2 text-base text-theme-backdrop transition-all duration-300 hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60",
                    focusRing
                  )}
                >
                  {status === "sending" ? (
                    <>
                      <RiLoader4Line
                        aria-hidden="true"
                        className="animate-spin"
                        size={18}
                      />
                      sending...
                    </>
                  ) : (
                    "send-concept"
                  )}
                </button>
                {status === "error" ? (
                  <p role="alert" className="text-sm text-[#e99287]">
                    {`//`} that didn&apos;t go through. Try again, or email me
                    at{" "}
                    <a
                      href={`mailto:${CONTACT.EMAIL}`}
                      className={cn("underline", focusRing)}
                    >
                      {CONTACT.EMAIL}
                    </a>
                    .
                  </p>
                ) : null}
              </form>
            )}
          </div>
        </section>

        <aside
          aria-label="What happens to your concept"
          className="border-t border-theme-stroke px-5 py-8 md:px-10 xl:sticky xl:top-0 xl:w-[44%] xl:self-start xl:border-t-0 xl:px-8 xl:py-10"
        >
          <Terminal entries={entries} status={status} />
        </aside>
      </div>
    </BoxLayout>
  );
}

const Flag = ({
  name,
  value,
  caret = false,
}: {
  name: string;
  value: string;
  caret?: boolean;
}) => (
  <span className="block pl-4">
    <span className="text-[#c27aff]">--{name}</span>{" "}
    <span className="text-primary-background">
      &quot;{value.length > 140 ? `${value.slice(0, 140)}...` : value}
      {caret ? (
        <span
          aria-hidden="true"
          className="inline-block h-[1.1em] w-[0.55em] animate-pulse bg-primary-background align-text-bottom motion-reduce:animate-none"
        />
      ) : null}
      &quot;
    </span>
  </span>
);

const Terminal = ({ entries, status }: { entries: Entries; status: Status }) => {
  const sent = status === "sent";
  const current = sent ? 1 : 0;

  const sendText: Record<Status, React.ReactNode> = {
    idle: STAGES[0].text,
    sending: "sending...",
    sent: "received. it's in my inbox.",
    error: "that didn't go through. try again.",
  };

  return (
    <div className="text-sm leading-6">
      <p className={comment}>{`//`} what happens to your concept</p>

      <p className="mt-4 break-words">
        <span className="text-emerald-400">~/figure-it-out</span>{" "}
        <span className="text-foreground">$</span>{" "}
        <span className="text-theme-heading-foreground">send</span>
        <Flag
          name="concept"
          value={entries.concept}
          caret={!sent && entries.concept === ""}
        />
        {entries.why.trim() ? <Flag name="why" value={entries.why} /> : null}
        {entries.name.trim() ? <Flag name="from" value={entries.name} /> : null}
        {entries.email.trim() ? (
          <Flag name="notify" value={entries.email} />
        ) : null}
      </p>

      <ol className="mt-6 flex flex-col gap-3">
        {STAGES.map((stage, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li
              key={stage.name}
              aria-current={active ? "step" : undefined}
              className="grid grid-cols-[1rem_1.5rem_4.25rem_1fr] gap-x-2"
            >
              <span
                aria-hidden="true"
                className={cn(
                  comment,
                  done && "text-emerald-400",
                  active &&
                    "animate-pulse text-primary-background motion-reduce:animate-none"
                )}
              >
                {done ? "✓" : active ? ">" : "·"}
              </span>
              <span className={comment}>0{index + 1}</span>
              <span
                className={cn(
                  done || active
                    ? "text-theme-heading-foreground"
                    : "text-foreground"
                )}
              >
                {stage.name}
              </span>
              <span
                className={cn(
                  index === 0 && status === "error" && "text-[#e99287]"
                )}
              >
                {index === 0 ? sendText[status] : stage.text}
                {active ? (
                  <span className="block text-primary-background">
                    {sent ? "<- your concept is here" : "<- you are here"}
                  </span>
                ) : null}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
