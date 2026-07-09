import { ImageReveal } from "@/components/shared/ImageReveal";
import { Reveal } from "@/components/shared/Reveal";
import type { BuildMoment } from "@/lib/data/behindTheBuild";

interface BehindBuildBlockProps {
  moment: BuildMoment;
  aspect: string;
  className?: string;
  delay?: number;
}

/**
 * One editorial block: image, title, one-line caption. Monochrome,
 * thin border, rounded corners — no gallery card chrome. Aspect ratio
 * is passed in per block so sizes can vary across the collage.
 */
export function BehindBuildBlock({ moment, aspect, className = "", delay = 0 }: BehindBuildBlockProps) {
  return (
    <Reveal className={className} delay={delay}>
      <div className="group">
        <div className="overflow-hidden rounded-lg border border-border transition-colors duration-300 group-hover:border-border-strong">
          <ImageReveal
            src={moment.image}
            alt={moment.alt}
            fill
            scrollTrigger
            sizes="(min-width: 1024px) 50vw, 90vw"
            containerClassName={`${aspect} w-full`}
            imageClassName="grayscale transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
        <h3 className="mt-5 font-heading text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-text-primary">
          {moment.title}
        </h3>
        <p className="mt-2 max-w-[42ch] text-[15px] leading-[1.6] text-text-secondary">
          {moment.caption}
        </p>
      </div>
    </Reveal>
  );
}
