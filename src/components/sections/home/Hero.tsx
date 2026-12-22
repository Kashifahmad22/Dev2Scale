import Link from "next/link";
import { Button, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroStage } from "@/components/sections/home/HeroStage";
import { MarkPoster } from "@/components/visuals/MarkPoster";
import { primaryCta } from "@/config/site";
import { heroContent, heroPillars } from "@/data/home";
import { cn } from "@/lib/utils";

/**
 * Hero, built for a ten-second read: what we build, for whom, one main action,
 * three pillars, all inside the first screen. The headline is plain HTML at
 * full opacity; the glass mark sits behind it and its middle line is outlined
 * so the glass shows through.
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[min(100svh,51rem)] flex-col overflow-hidden bg-void text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_60%_at_0%_100%,rgba(250,90,30,0.26),transparent_70%),radial-gradient(50%_60%_at_100%_0%,rgba(7,87,242,0.34),transparent_70%)]"
      />
      <div
        aria-hidden
        className="grid-paper-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(75%_75%_at_50%_45%,black,transparent_90%)]"
      />
      <Container className="relative flex flex-1 flex-col pt-[calc(var(--header-height)+0.5rem)]">
        <div className="relative flex flex-1 flex-col items-center justify-center py-5 text-center sm:py-6 short:!py-3 squat:!py-1">
          <div className="relative w-full">
            <HeroStage className="absolute left-1/2 top-0 h-48 w-full -translate-x-1/2 -translate-y-1/2 sm:top-1/2 sm:h-[128%] sm:w-[106%] sm:-translate-y-[45.5%] lg:h-[150%] lg:w-[72rem]">
              <div className="w-[17rem] sm:w-[31rem] lg:w-[48rem] short:!w-[27rem] squat:!w-[9.5rem] max-sm:[@media(max-height:600px)]:hidden [transform:perspective(900px)_rotateX(8deg)_rotateY(-12deg)]">
                <MarkPoster className="h-auto w-full" />
              </div>
            </HeroStage>
            {/* Dims the mark behind the words, so the outlined line stays clear of its bright edges. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 top-8 bg-[radial-gradient(52%_60%_at_50%_50%,rgba(3,5,12,0.3),transparent)] max-sm:hidden"
            />
            <p className="label relative pt-24 text-white/80 sm:pt-0 squat:!pt-[3.75rem]">{heroContent.eyebrow}</p>
            <h1 className="relative mt-4 squat:!mt-3 short:!mt-3 text-[clamp(2.625rem,min(0.7rem+8.2vw,14.6svh),8.25rem)] font-bold leading-[0.94] tracking-[-0.045em] [text-shadow:0_2px_28px_rgba(3,5,12,0.65)] sm:mt-6">
              {heroContent.headline.map((line, i) => (
                <span key={line} className={cn("block", i === 1 && "text-outline sm:tracking-[0.005em]")}>
                  {line}{" "}
                </span>
              ))}
            </h1>
          </div>

          <p className="relative mt-7 max-w-[40rem] text-body text-white/90 [text-shadow:0_1px_14px_rgba(3,5,12,0.9)] sm:mt-10 sm:text-lead short:!mt-5 short:max-w-[48rem] short:!text-base squat:!mt-4 squat:!text-[0.9375rem] squat:!leading-normal">{heroContent.intro}</p>
          <div className="relative mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-1 sm:mt-7 short:!mt-4 squat:!mt-3">
            <Button href={primaryCta.href} size="lg" variant="ember">
              {primaryCta.label}
            </Button>
            <TextLink href={heroContent.secondaryCta.href} tone="ink" className="min-h-11">
              {heroContent.secondaryCta.label}
            </TextLink>
          </div>
        </div>

        <ul className="relative grid grid-cols-3 border-t border-line-dark">
          {heroPillars.map((p, i) => (
            <li key={p.id} className={cn("border-line-dark", i > 0 && "border-l")}>
              <Link
                href={p.href}
                prefetch={false}
                className={cn("group block h-full py-3.5 pr-2 sm:py-5 short:!py-3 squat:!py-2", i > 0 && "pl-3 sm:pl-6")}
              >
                <span className="block text-base font-semibold tracking-[-0.02em] sm:text-xl">{p.label}</span>
                <span className="mt-0.5 block text-xs leading-snug text-white/75 transition-colors group-hover:text-white sm:text-support">{p.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
