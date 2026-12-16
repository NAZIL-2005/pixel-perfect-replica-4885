import { useState } from "react";
import { Images, ChevronLeft, ChevronRight } from "lucide-react";
import type { GroupCompany } from "@/data/content";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function CompanyGallery({ company }: { company: GroupCompany }) {
  const [selected, setSelected] = useState(0);
  const photos = company.photos ?? [];
  const photo = photos[selected];
  if (!photo) return null;

  return (
    <Dialog onOpenChange={(open) => { if (open) setSelected(0); }}>
      <DialogTrigger asChild>
        <button type="button" aria-label={`View ${company.name} gym photos`} className="flex h-48 w-full flex-col items-center justify-center gap-3 border-b border-border p-5 text-primary transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring">
          <img src={company.logo} alt={`${company.name} logo`} loading="lazy" className="min-h-0 w-full flex-1 object-contain" />
          <span className="inline-flex items-center gap-2 text-sm font-semibold"><Images className="h-4 w-4" /> View gym photos · {photos.length}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto p-4 sm:p-6">
        <DialogHeader className="pr-8">
          <DialogTitle className="font-serif text-2xl sm:text-3xl">{company.name} — Gym Photos</DialogTitle>
          <DialogDescription>Explore our gym in {company.region}.</DialogDescription>
        </DialogHeader>
        <div className="flex h-[30dvh] items-center justify-center bg-secondary sm:h-[48dvh]">
          <img src={photo.src} alt={photo.alt} className="h-full w-full object-contain" />
        </div>
        <div className="flex items-center justify-between gap-3">
          <Button variant="outline" size="icon" aria-label="Previous gym photo" onClick={() => setSelected((selected + photos.length - 1) % photos.length)}><ChevronLeft /></Button>
          <p className="text-center text-sm text-muted-foreground" aria-live="polite">Photo {selected + 1} of {photos.length}</p>
          <Button variant="outline" size="icon" aria-label="Next gym photo" onClick={() => setSelected((selected + 1) % photos.length)}><ChevronRight /></Button>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {photos.map((item, index) => (
            <button key={item.src} type="button" aria-label={`Show gym photo ${index + 1}`} aria-pressed={selected === index} onClick={() => setSelected(index)} className="aspect-square overflow-hidden border-2 border-transparent aria-pressed:border-primary focus-visible:outline-2 focus-visible:outline-ring">
              <img src={item.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        {company.photoSourceUrl && <a href={company.photoSourceUrl} target="_blank" rel="noopener noreferrer" className="w-fit text-sm text-primary underline underline-offset-4">View on Google</a>}
      </DialogContent>
    </Dialog>
  );
}