import { groupCompanies } from "@/data/content";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { CompanyGallery } from "@/components/site/CompanyGallery";

export function CompanyGrid() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {groupCompanies.map((company, index) => (
        <article key={company.key} className="flex min-w-0 flex-col border border-border bg-card">
          {company.photos?.length ? <CompanyGallery company={company} /> : <div className="flex h-48 items-center justify-center border-b border-border p-6">
            {company.logo ? (
              <img src={company.logo} alt={`${company.name} logo`} loading="lazy" className="h-full w-full object-contain" />
            ) : (
              <p className="max-w-full break-words text-center font-serif text-3xl leading-tight text-primary">{company.name}</p>
            )}
          </div>}
          <div className="flex flex-1 flex-col p-7">
            <p className="text-xs font-semibold uppercase text-primary">{company.sector}</p>
            <h3 className="mt-3 break-words text-3xl leading-tight">{company.name}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{company.description}</p>
            <div className="mt-5 flex flex-col gap-2">
              {site.companyPhones[company.key]?.map((phone) => {
                const href = whatsappLink(phone, `Hello NouNAZ Team, I would like to enquire about ${company.name}.`);
                if (!href) return null;
                return (
                  <a
                    key={phone}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 bg-whatsapp px-4 py-2.5 text-sm font-semibold text-background transition hover:opacity-90"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> {phone}
                  </a>
                );
              })}
            </div>
            <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-xs text-muted-foreground">
              <span>{company.region}</span><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
