import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { SectionHead } from "@/components/site/Layout";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import noushadPortrait from "@/assets/noushad-uppdathil-portrait.png.asset.json";
import nazilPortrait from "@/assets/muhammed-nazil-portrait.jpg.asset.json";
import nazilaPortrait from "@/assets/nazila-noushadh-portrait.png.asset.json";
import nasneenPortrait from "@/assets/fathimathul-nasneen-portrait.png.asset.json";
import nihadPortrait from "@/assets/muhammed-nihad-kandathil-portrait.png.asset.json";

export function Leadership({ compact = false }: { compact?: boolean }) {
  const { managingDirector, owner, boardDirector, boardDirectorNasneen, boardDirectorNihad } = site.leadership;
  const directorWhatsApp = whatsappLink(managingDirector.whatsappNumber, "Hello Noushad, I would like to enquire about NouNAZ Group of Companies.");
  const ownerWhatsApp = whatsappLink(owner.whatsappNumber, "Hello Nazil, I would like to enquire about NouNAZ Group of Companies.");
  return (
    <section aria-label="Leadership" className={compact ? "" : "mx-auto max-w-7xl px-6 py-24"}>
      <SectionHead eyebrow="Our Leadership" title={compact ? "Contact our leadership" : "The people behind NouNAZ"} />
      <div className={`mt-10 grid gap-8 ${compact ? "" : "md:grid-cols-2"}`}>
        <article className="min-w-0 border border-border bg-card p-8">
          {!compact && <img src={noushadPortrait.url} alt={managingDirector.name} width={768} height={1024} loading="lazy" className="mb-8 aspect-[3/4] w-full object-cover object-top" />}
          <p className="eyebrow text-primary">{managingDirector.role}</p>
          <h3 className="mt-4 text-3xl">{managingDirector.name}</h3>
          <div className="mt-6 space-y-3 text-sm">
            <a href={`mailto:${managingDirector.email}`} className="block break-all text-primary underline underline-offset-4">{managingDirector.email}</a>
            <a href={`tel:${managingDirector.phone}`} className="block text-primary underline underline-offset-4">{managingDirector.phone}</a>
            {directorWhatsApp && (
              <a href={directorWhatsApp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp px-4 py-2.5 text-sm font-semibold text-background transition hover:opacity-90">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp: {managingDirector.whatsappDisplay}
              </a>
            )}
          </div>
        </article>
        <article className="min-w-0 border border-border bg-card p-8">
          {!compact && <img src={nazilPortrait.url} alt={owner.name} width={768} height={1152} loading="lazy" className="mb-8 aspect-[3/4] w-full object-cover object-top" />}
          <p className="eyebrow text-primary">{owner.role}</p>
          <h3 className="mt-4 text-3xl">{owner.name}</h3>
          {!compact && <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{owner.bio}</p>}
          <a href={`mailto:${owner.email}`} className="mt-6 block break-all text-sm text-primary underline underline-offset-4">{owner.email}</a>
          <a href={owner.website} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-primary underline underline-offset-4">Nazil’s official website</a>
          {ownerWhatsApp && (
            <a href={ownerWhatsApp} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 bg-whatsapp px-4 py-2.5 text-sm font-semibold text-background transition hover:opacity-90">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp: {owner.whatsappDisplay}
            </a>
          )}
        </article>
        <article className="min-w-0 border border-border bg-card p-8">
          {!compact && <img src={nazilaPortrait.url} alt={boardDirector.name} width={768} height={1024} loading="lazy" className="mb-8 aspect-[3/4] w-full object-cover object-top" />}
          <p className="eyebrow text-primary">{boardDirector.role}</p>
          <h3 className="mt-4 text-3xl">{boardDirector.name}</h3>
        </article>
        <article className="min-w-0 border border-border bg-card p-8">
          {!compact && <img src={nasneenPortrait.url} alt={boardDirectorNasneen.name} width={768} height={1024} loading="lazy" className="mb-8 aspect-[3/4] w-full object-cover object-top" />}
          <p className="eyebrow text-primary">{boardDirectorNasneen.role}</p>
          <h3 className="mt-4 text-3xl">{boardDirectorNasneen.name}</h3>
        </article>
        <article className="min-w-0 border border-border bg-card p-8">
          {!compact && <img src={nihadPortrait.url} alt={boardDirectorNihad.name} width={768} height={1024} loading="lazy" className="mb-8 aspect-[3/4] w-full object-cover object-top" />}
          <p className="eyebrow text-primary">{boardDirectorNihad.role}</p>
          <h3 className="mt-4 text-3xl">{boardDirectorNihad.name}</h3>
        </article>
      </div>
    </section>
  );
}