import { ImageReveal } from "@/components/shared/ImageReveal";
import type { EvidenceItem } from "@/lib/data/evidence";

interface EvidenceCardProps {
  item: EvidenceItem;
}

/**
 * A single proof block: image placeholder, title, short description.
 * Whole card sits inside a thin border (unlike BehindBuildBlock, where
 * only the image is bordered) — matches the "evidence card" framing
 * this section calls for.
 */
export function EvidenceCard({ item }: EvidenceCardProps) {
  return (
    <div className="group h-full overflow-hidden rounded-lg border border-border transition-colors duration-300 hover:border-border-strong">
      <ImageReveal
        src={item.image}
        alt={item.alt}
        fill
        scrollTrigger
        sizes="(min-width: 1024px) 50vw, 90vw"
        containerClassName="aspect-[16/10] w-full"
        imageClassName="grayscale transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div className="p-6 lg:p-8">
        <h3 className="font-heading text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-text-primary lg:text-[22px]">
          {item.title}
        </h3>
        <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary">
          {item.description}
        </p>
      </div>
    </div>
  );
}
