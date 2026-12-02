import type { Service } from "@/lib/data/services";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="h-full rounded-lg border border-border p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-border-strong hover:bg-bg-elevated">
      <h3 className="font-heading text-[22px] font-medium leading-[1.2] tracking-[-0.01em] text-text-primary lg:text-[24px]">
        {service.title}
      </h3>
      <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary">
        {service.description}
      </p>
      {/* <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary">
       Starting from Rs. {service.startingPrice}
      </p> */}
    </div>
  );
}
