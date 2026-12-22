import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { clientLogos, type ClientLogo } from "@/data/media";

/** Client wordmarks. Renders only from four real clients onwards; otherwise nothing. */
export function ClientLogoStripSlot({ clients = clientLogos }: { clients?: ClientLogo[] }) {
  if (clients.length < 4) return null;
  return (
    <section aria-label="Clients we’ve worked with" className="border-y border-line bg-canvas py-10">
      <Container>
        <ul className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
          {clients.map((c) => {
            const logo = <Image src={c.src} alt={c.name} width={c.width} height={c.height} className="h-8 w-auto" />;
            return <li key={c.name}>{c.href ? <a href={c.href}>{logo}</a> : logo}</li>;
          })}
        </ul>
      </Container>
    </section>
  );
}
