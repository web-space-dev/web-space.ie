import { Fragment } from "react";
import { Content } from "../../interfaces/service";

import Project from "../../pages/projects/[slug]";
import { ContentParagraph } from "../project/sections/content-paragraph";
import Gallery1 from "../project/sections/gallery-1";
import Gallery2 from "../project/sections/gallery-2";
import LargeTextArea from "../project/sections/largeTextArea";
import DynamicTextAndImages from "../project/sections/the-challenge";
import Approach from "../home/approach";
import { SubHero } from "../page/subHero";
import { PageSection } from "../page/pageSection";
import { ServiceCategoryImageList } from "../serviceCategory/ServiceCategoryImageList";
import { ServiceCategoryCta } from "../serviceCategory/ServiceCategoryCta";

interface IProps {
  content: Content[];
  onCtaClick?: (ctaText?: string) => void;
}

export default function ServicesBody({ content, onCtaClick }: IProps) {
  const renderContent = (item: Content) => {
    switch (item.__typename) {
      case "ServicesFieldsContentSubHeroLargeTextLayout":
        return <SubHero text={item.subHeroLargeText || ""} />;
      case "ServicesFieldsContentSimpleSectionLayout":
        return (
          <PageSection
            title={item.title || ""}
            pillText={item.pillText || ""}
            content={item.content}
          />
        );
      case "ServicesFieldsContentLargeTextAreaLayout":
        return <LargeTextArea text={item.largeTextArea || ""} />;

      case "ServicesFieldsContentGallery1Layout":
        return <Gallery1 images={item.gallery1} />;

      case "ServicesFieldsContentGallery2Layout":
        return <Gallery2 images={item.gallery2} />;

      case "ServicesFieldsContentDynamicTextImageLayout":
        return (
          <DynamicTextAndImages
            title={item.title || ""}
            content={item.dynamicTextAndImage}
            fontSize={["Large"]}
            pillHeading={false}
          />
        );

      case "ServicesFieldsContentParagraphFieldLayout":
        return <ContentParagraph content={item.paragraphItem} />;

      case "ServicesFieldsContentImageListLayout":
        return item.imageList?.length > 0 ? (
          <ServiceCategoryImageList
            imageList={item.imageList}
            title={item.imageListTitle}
          />
        ) : null;

      case "ServicesFieldsContentApproachLayout":
        return item.approach?.length > 0 ? (
          <Approach
            items={item.approach}
            title={item.title || undefined}
            showChatCard={false}
          />
        ) : null;

      case "ServicesFieldsContentCtaLayout":
        return (
          <ServiceCategoryCta
            text={item.text}
            ctaText={item.ctaText}
            onClick={() => onCtaClick?.(item.ctaText)}
          />
        );
    }
  };

  return (
    <>
      {content?.map((item, index) => {
        return <Fragment key={index}>{renderContent(item)}</Fragment>;
      })}
    </>
  );
}
