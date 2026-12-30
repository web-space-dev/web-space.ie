import styled from "@emotion/styled";
import Pill from "../global/pill";
import { Row } from "../global/grid/Row";
import { Col } from "../global/grid/Col";
import { breakpoints, colors, dimensions } from "../../styles/variables";
import { getRemSize } from "../../styles/globalCss";

interface IProps {
  title?: string;
  pillText?: string;
  content?: string;
}

export const SectionTitle = styled.h2`
  font-size: ${getRemSize(dimensions.textSizes.large.desktop)};
  @media all and (max-width: ${breakpoints.md}px) {
    font-size: ${getRemSize(dimensions.headingSizes.cta.desktop)};
  }
`;
const StyledParagraph = styled.div`
  margin-top: 40px;

  a {
    color: ${colors.accent};
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 4px;

    &:hover,
    &:focus {
      color: ${colors.white};
    }
  }

  li {
    font-size: ${getRemSize(dimensions.textSizes.normal.desktop)};
    margin-bottom: 0.5rem;

    @media all and (max-width: ${breakpoints.md}px) {
      font-size: ${getRemSize(dimensions.textSizes.normal.mobile)};
    }

    // Some CMS lists wrap each item in a paragraph
    p {
      margin-bottom: 0;
    }
  }

  @media all and (max-width: ${breakpoints.md}px) {
    margin-top: 15px;
    font-size: ${getRemSize(dimensions.textSizes.normal.mobile)};
  }
`;

export function PageSection({ title, pillText, content }: IProps) {
  return (
    <Row>
      <Col span={4}>
        <SectionTitle>{title}</SectionTitle>
      </Col>
      <Col span={8}>
        {pillText && <Pill pillText={pillText} />}
        <StyledParagraph dangerouslySetInnerHTML={{ __html: content }} />
      </Col>
    </Row>
  );
}
