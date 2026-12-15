import { groupCompanies } from "@/data/content";
import { site } from "@/config/site";

export function CompanyGrid() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {groupCompanies.map((company, index) => (
        <article key={company.key} className="flex min-w-0 flex-col border border-border bg-card">
          <div className="flex h-48 items-center justify-center border-b border-border p-6">
            {company.logo ? (
              <img src={company.logo} alt={`${company.name} logo`} loading="lazy" className="h-full w-full object-contain" />
            ) : (
              <p className="max-w-full break-words text-center font-serif text-3xl leading-tight text-primary">{company.name}</p>
            )}
          </div>
          <div className="flex flex-1 flex-col p-7">
            <p className="text-xs font-semibold uppercase text-primary">{company.sector}</p>
            <h3 className="mt-3 break-words text-3xl leading-tight">{company.name}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{company.description}</p>
            {site.companyPhones[company.key]?.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="mt-4 block w-fit text-sm text-primary underline underline-offset-4">{phone}</a>
            ))}
            <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-xs text-muted-foreground">
              <span>{company.region}</span><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}