import { useState } from "react";
import { GridContainer } from "../global/grid/gridContainer";
import { Service } from "../../interfaces/service";
import { ServiceHero } from "./serviceHero";
import ServicesBody from "./content";
import { Contact } from "../contact";

interface ServiceDetailProps {
  service: Service;
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState("");

  const handleCtaClick = (ctaText?: string) => {
    setContactSubject(ctaText || "");
    setIsContactOpen(true);
  };

  return (
    <>
      <ServiceHero title={service.title} image={service.featuredImage?.node} />
      <GridContainer>
        <ServicesBody
          content={service.servicesFields?.content}
          onCtaClick={handleCtaClick}
        />
      </GridContainer>
      <Contact
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        dark={true}
        defaultSubject={contactSubject}
      />
    </>
  );
}
