import partnersData from '@/data/partners.json';

interface PartnerItem {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl: string;
}

export const PartnersScroll = () => {
  const partners = partnersData as PartnerItem[];

  if (partners.length === 0) {
    return null;
  }

  // Duplicate partners array for seamless infinite scroll
  const duplicatedPartners = [...partners, ...partners];

  return (
    <div className="relative overflow-hidden">
      <div className="flex animate-scroll-partners">
        {duplicatedPartners.map((partner, index) => (
          <a
            key={`${partner.id}-${index}`}
            href={partner.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 mx-8 transition-transform hover:scale-110"
          >
            <img
              src={partner.logoUrl}
              alt={partner.name}
              className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all"
            />
          </a>
        ))}
      </div>
    </div>
  );
};
