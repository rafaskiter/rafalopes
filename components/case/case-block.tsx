import type { CaseBlock as CaseBlockType, Category, Locale } from "@/types";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { CaseMedia } from "@/components/case/case-media";
import { cn, readableOn } from "@/lib/utils";

function BlockHeading({ block }: { block: CaseBlockType }) {
  if (!block.eyebrow && !block.heading) return null;
  return (
    <Reveal>
      {block.eyebrow && (
        <span className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">
          <span className="size-1.5 rounded-full bg-current" />
          {block.eyebrow}
        </span>
      )}
      {block.heading && (
        <h2 className="font-display text-balance text-3xl leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
          {block.heading}
        </h2>
      )}
    </Reveal>
  );
}

function Body({ body }: { body?: string[] }) {
  if (!body?.length) return null;
  return (
    <div className="grid gap-5 text-xl text-muted">
      {body.map((p, i) => (
        <Reveal key={i} delay={0.05 * i}>
          <p className="text-pretty">{p}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function CaseBlock({
  block,
  category,
  locale,
}: {
  block: CaseBlockType;
  category: Category;
  locale: Locale;
}) {
  const media = block.media ?? [];

  switch (block.layout) {
    case "text":
      return (
        <Container className="py-[clamp(3rem,7vh,6rem)]">
          <div className="max-w-3xl">
            <BlockHeading block={block} />
            <div className="mt-8">
              <Body body={block.body} />
            </div>
          </div>
        </Container>
      );

    case "split":
      return (
        <Container className="py-[clamp(3rem,7vh,6rem)]">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <BlockHeading block={block} />
              <div className="mt-8">
                <Body body={block.body} />
              </div>
            </div>
            {media[0] && (
              <Reveal delay={0.1}>
                <CaseMedia
                  locale={locale}
                  seed={media[0].seed}
                  src={media[0].src}
                  alt={media[0].alt}
                  fit={media[0].fit}
                  category={category}
                  ratio={media[0].ratio ?? "4/3"}
                  label={media[0].label}
                />
              </Reveal>
            )}
          </div>
        </Container>
      );

    case "wide-media":
      return (
        <Container className="py-[clamp(3rem,7vh,6rem)]">
          {(block.heading || block.body) && (
            <div className="mb-10 max-w-3xl">
              <BlockHeading block={block} />
              <div className="mt-6">
                <Body body={block.body} />
              </div>
            </div>
          )}
          {media[0] && (
            <Reveal>
              <CaseMedia
                  locale={locale}
                seed={media[0].seed}
                src={media[0].src}
                alt={media[0].alt}
                fit={media[0].fit}
                category={category}
                ratio={media[0].ratio ?? "21/9"}
                label={media[0].label}
                sizes="(max-width: 1280px) 100vw, 1200px"
              />
            </Reveal>
          )}
        </Container>
      );

    case "media-grid":
      return (
        <Container className="py-[clamp(3rem,7vh,6rem)]">
          {(block.heading || block.body) && (
            <div className="mb-10 max-w-3xl">
              <BlockHeading block={block} />
              <div className="mt-6">
                <Body body={block.body} />
              </div>
            </div>
          )}
          <div
            className={cn(
              "grid gap-4 sm:gap-6",
              media.length >= 4
                ? "sm:grid-cols-2 lg:grid-cols-3"
                : media.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-3",
            )}
          >
            {media.map((m, i) => (
              <Reveal key={m.seed} delay={0.04 * i}>
                <CaseMedia
                  locale={locale}
                  seed={m.seed}
                  src={m.src}
                  alt={m.alt}
                  fit={m.fit}
                  category={category}
                  ratio={m.ratio ?? "1/1"}
                  label={m.label}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      );

    case "metrics":
      return (
        <Container className="py-[clamp(3rem,7vh,6rem)]">
          <div className="grid gap-8 border-y border-line py-12 sm:grid-cols-3">
            {block.metrics?.map((m, i) => (
              <Reveal key={i} delay={0.06 * i}>
                <p className="font-display text-5xl tracking-tight sm:text-6xl">
                  {m.value}
                </p>
                <p className="mt-3 text-sm text-muted">{m.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      );

    case "list":
      return (
        <Container className="py-[clamp(3rem,7vh,6rem)]">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
            <BlockHeading block={block} />
            <ul className="space-y-px">
              {block.list?.map((item, i) => (
                <Reveal as="li" key={i} delay={0.04 * i}>
                  <div className="border-t border-line py-5">
                    <p className="text-lg font-medium">{item.title}</p>
                    {item.description && (
                      <p className="mt-1 text-muted">{item.description}</p>
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      );

    case "quote":
      return (
        <Container className="py-[clamp(4rem,9vh,7rem)]">
          <Reveal>
            <blockquote className="mx-auto max-w-4xl text-center">
              <p className="font-display text-balance text-3xl leading-tight sm:text-4xl lg:text-5xl">
                “{block.quote?.text}”
              </p>
              {block.quote?.author && (
                <footer className="mt-6 text-sm uppercase tracking-widest text-muted">
                  {block.quote.author}
                </footer>
              )}
            </blockquote>
          </Reveal>
        </Container>
      );

    case "icons":
      return (
        <Container className="py-[clamp(3rem,7vh,6rem)]">
          {(block.heading || block.body) && (
            <div className="mb-10 max-w-3xl">
              <BlockHeading block={block} />
              <div className="mt-6">
                <Body body={block.body} />
              </div>
            </div>
          )}
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 sm:gap-4 lg:grid-cols-10">
            {block.icons?.map((icon, i) => (
              <Reveal key={icon} delay={0.02 * i}>
                <div className="flex aspect-square items-center justify-center rounded-lg border border-line bg-bg-elevated p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={icon} alt="" className="h-full w-full object-contain" />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      );

    case "panel": {
      const tone = block.panel?.tone ?? "#ffffff";
      const ink = readableOn(tone);
      const below = block.panel?.mediaPosition === "below";
      const chips = block.panel?.chips;
      const images = (
        <div
          className={cn(
            "flex min-w-0 items-end justify-center gap-3 sm:gap-5",
            below && "mt-10",
          )}
        >
          {media.map((m) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={m.seed}
              src={m.src}
              alt={m.alt ?? ""}
              loading="lazy"
              className={cn(
                "h-auto min-w-0 flex-1",
                m.fit === "cover" ? "rounded-2xl sm:rounded-3xl" : "",
                block.panel?.device &&
                  "rounded-[1.3rem] border-[3px] border-[#12110f] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)] sm:rounded-[2rem] sm:border-4",
                media.length === 1 && !below && "max-w-md lg:max-w-none",
              )}
            />
          ))}
        </div>
      );
      return (
        <Container className="py-3 sm:py-4">
          <Reveal>
            <div
              className="overflow-hidden rounded-[2rem] p-6 sm:rounded-[2.5rem] sm:p-10 lg:p-14"
              style={{ backgroundColor: tone, color: ink }}
            >
              <div
                className={cn(
                  !below && "grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14",
                )}
              >
                <div className={cn("min-w-0", below && "max-w-3xl")}>
                  {block.eyebrow && (
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] opacity-70">
                      {block.eyebrow}
                    </p>
                  )}
                  {block.heading && (
                    <h2 className="font-display text-balance text-4xl leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
                      {block.heading}
                    </h2>
                  )}
                  {block.body?.map((p, i) => (
                    <p key={i} className="mt-5 text-pretty text-lg opacity-80 sm:text-xl">
                      {p}
                    </p>
                  ))}
                  {chips && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {chips.map((c) => (
                        <li
                          key={c}
                          className="rounded-full border px-4 py-1.5 text-sm font-semibold"
                          style={{ borderColor: ink === "#0a0a0a" ? "rgba(10,10,10,0.35)" : "rgba(255,255,255,0.4)" }}
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                  {block.list && (
                    <ul className="mt-8 space-y-5">
                      {block.list.map((item) => (
                        <li key={item.title}>
                          <p className="font-display text-2xl leading-tight">{item.title}</p>
                          {item.description && (
                            <p className="mt-1 opacity-75">{item.description}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {!below && images}
              </div>
              {below && images}
            </div>
          </Reveal>
        </Container>
      );
    }

    case "palette":
      return (
        <Container className="py-3 sm:py-4">
          {(block.heading || block.body) && (
            <div className="mb-8 max-w-3xl pt-6">
              <BlockHeading block={block} />
              <div className="mt-5">
                <Body body={block.body} />
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {block.palette?.map((c, i) => (
              <Reveal key={c.hex} delay={0.04 * i}>
                <div
                  className="flex aspect-[4/5] flex-col justify-between rounded-2xl border border-black/10 p-4"
                  style={{ backgroundColor: c.hex, color: readableOn(c.hex) }}
                >
                  <div>
                    <p className="text-sm font-semibold">{c.name}</p>
                    <p className="mt-0.5 font-mono text-xs uppercase opacity-80">{c.hex}</p>
                  </div>
                  {c.role && <p className="text-xs leading-snug opacity-80">{c.role}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      );

    case "specimens":
      return (
        <Container className="py-3 sm:py-4">
          {(block.heading || block.body) && (
            <div className="mb-8 max-w-3xl pt-6">
              <BlockHeading block={block} />
              <div className="mt-5">
                <Body body={block.body} />
              </div>
            </div>
          )}
          <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
            {block.specimens?.map((t, i) => (
              <Reveal key={t.name} delay={0.05 * i}>
                <div className="flex h-full flex-col justify-between rounded-[1.75rem] bg-[#12110f] p-6 text-[#fff5e3] sm:p-8">
                  <p
                    className="text-7xl leading-none sm:text-8xl"
                    style={{ fontFamily: t.family, fontWeight: t.weight }}
                  >
                    Aa
                  </p>
                  <div className="mt-10">
                    <p
                      className="text-xl leading-snug sm:text-2xl"
                      style={{ fontFamily: t.family, fontWeight: t.weight }}
                    >
                      {t.sample}
                    </p>
                    <p className="mt-4 text-sm font-semibold">{t.name}</p>
                    <p className="text-sm opacity-70">{t.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      );

    default:
      return null;
  }
}
