import { useState, useEffect } from "react";
import { ISiteData } from "../interfaces/site";
import { StyledWrapper } from "../styles/styled-wrapper";
import Footer from "./global/footer";
import Wrapper from "./global/wrapper";
import Navbar from "./navbar";
import styled from "@emotion/styled";
import Loader from "./global/loader";

import { GoogleAnalytics } from "@next/third-parties/google";
import ComingSoon from "./global/comingSoon";

const gaId = process.env.NEXT_PUBLIC_GA_TRACKING_ID;

const StyledLink = styled.a<{ loading: string }>`
  position: absolute;
  top: -40px;
  left: 0;
  background: ${({ loading }) => (loading === "true" ? "#000" : "#fff")};
  color: ${({ loading }) => (loading === "true" ? "#fff" : "#000")};
  padding: 8px;
  z-index: 100;
  text-decoration: none;
  transition: top 0.3s;

  &:focus {
    top: 0;
  }
`;

// Sits on top of the page so the content is always in the server-rendered HTML
const StyledLoaderOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: #000;
`;

interface ILayout {
  children: React.ReactNode;
  pageTitle?: string;
  pageDescription?: string;
  siteData?: ISiteData;
  isHomePage?: boolean;
  disableFooter?: boolean;
}

export default function Layout({
  pageTitle,
  pageDescription,
  siteData,
  children,
  isHomePage = false,
  disableFooter = false,
}: ILayout) {
  const isHome = isHomePage;
  const [isLoading, setIsLoading] = useState(isHome);
  const [dark, setDark] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const [currentPath, setCurrentPath] = useState("");

  const isProduction = process.env.NODE_ENV === "production";
  const showLoader = isProduction && isLoading && isHome;

  // Pages to exclude from coming soon
  // const excludedPages = ["hosting-maintenance-sla", "privacy-policy"];
  // const isExcludedPage = excludedPages.some((page) =>
  //   currentPath.includes(page),
  // );
  // const isComingSoon = true && !isExcludedPage;

  useEffect(() => {
    // Set current path on mount
    setCurrentPath(window.location.pathname);

    const handleScroll = () => {
      setDark(window.scrollY > 20);
    };

    if (window.location.pathname === "/") {
      window.addEventListener("scroll", handleScroll);

      // Clean up the event listener when the component unmounts
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    } else {
      setDark(true);
    }
  }, []);

  useEffect(() => {
    const hasVisitedHome = localStorage.getItem("hasVisitedHome");
    const now = new Date().getTime();
    const twelveHours = 12 * 60 * 60 * 1000; // 12 hours in milliseconds

    if (hasVisitedHome === "true") {
      // If the previous version is "true", show the homepage and update to the current timestamp
      setIsLoading(true);
      localStorage.setItem("hasVisitedHome", now.toString());
    } else if (
      hasVisitedHome &&
      now - parseInt(hasVisitedHome, 10) < twelveHours
    ) {
      // If the timestamp is within the last 12 hours, show the homepage
      setIsLoading(false);
    } else {
      // Otherwise, update to the current timestamp
      setIsLoading(true);
      localStorage.setItem("hasVisitedHome", now.toString());
    }
  }, []);

  // Stop the page scrolling behind the loader
  useEffect(() => {
    if (!showLoader) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [showLoader]);

  // if (isComingSoon) {
  //   return (
  //     <StyledWrapper>
  //       <Wrapper
  //         pageTitle={"WEB Space"}
  //         pageDescription={pageDescription}
  //         siteData={siteData}
  //       />

  //       <main id="content">
  //         <ComingSoon />
  //       </main>

  //       {process.env.NODE_ENV === "production" && gaId && (
  //         <GoogleAnalytics gaId={gaId} />
  //       )}
  //     </StyledWrapper>
  //   );
  // }

  return (
    <StyledWrapper>
      <Wrapper
        pageTitle={pageTitle}
        pageDescription={pageDescription}
        siteData={siteData}
      />

      {/* <StyledLink
        className="skip-to-content"
        href="#content"
        loading={isLoading.toString()}
      >
        Skip to Content
      </StyledLink> */}

      {showLoader && (
        <StyledLoaderOverlay data-loader>
          <Loader finishLoading={() => setIsLoading(false)} />
        </StyledLoaderOverlay>
      )}

      {/* Changing the key replays the entrance animations once the loader ends */}
      <div key={showLoader ? "loading" : "ready"} inert={showLoader}>
        <Navbar dark={dark} sticky={true} />

        <main id="content">{children}</main>

        {!disableFooter && <Footer setFooterInView={setFooterInView} />}
      </div>

      {isProduction && gaId && <GoogleAnalytics gaId={gaId} />}
    </StyledWrapper>
  );
}
