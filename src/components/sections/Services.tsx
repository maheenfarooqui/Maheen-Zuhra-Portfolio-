import { Reveal } from "@/components/shared/Reveal";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { services } from "@/lib/data/services";

export function Services() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="w-full bg-transparent"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left — sticky heading + paragraph */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="max-w-[640px]">
                <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-text-primary lg:text-[44px]">
                  What I Can Build For You
                </h2>
                <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
                 Tell me about your project, and I&apos;ll help you build it: from
                  an online store or a business dashboard to a full web app,
                  with clear scope and honest timelines.
                </p>
                <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
                  Delivery time depends on the scope of the project.
                </p>
                <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-text-secondary lg:text-[18px]">
                  Every project is responsive, secure and built with clean,
                  maintainable code.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right — service cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {services.map((service, index) => (
                <Reveal key={service.title} delay={index * 0.08}>
                  <ServiceCard service={service} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
