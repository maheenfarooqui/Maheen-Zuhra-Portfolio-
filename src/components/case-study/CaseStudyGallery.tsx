import { ImageReveal } from "@/components/shared/ImageReveal";

interface GalleryImage {
  image: string;
  alt: string;
}

interface CaseStudyGalleryProps {
  images: GalleryImage[];
}

/**
 * Featured image full width, remaining images in a balanced 2-column
 * grid below — premium imagery without turning into a slider or a
 * uniform thumbnail wall.
 */
export function CaseStudyGallery({ images }: CaseStudyGalleryProps) {
  const [feature, ...rest] = images;
  if (!feature) return null;

  return (
    <div className="space-y-8">
      <ImageReveal
        src={feature.image}
        alt={feature.alt}
        fill
        scrollTrigger
        sizes="(min-width: 1024px) 1120px, 90vw"
        containerClassName="aspect-[16/9] w-full rounded-lg border border-border"
        imageClassName="grayscale"
      />

      {rest.length > 0 && (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {rest.map((item) => (
            <ImageReveal
              key={item.image}
              src={item.image}
              alt={item.alt}
              fill
              scrollTrigger
              sizes="(min-width: 640px) 45vw, 90vw"
              containerClassName="aspect-[4/3] w-full rounded-lg border border-border"
              imageClassName="grayscale"
            />
          ))}
        </div>
      )}
    </div>
  );
}
