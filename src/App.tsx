import { useEffect, useState } from "react";
import { Box } from "@mui/material";

import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import type { PanelId } from "./types/navigation";
import { panelFromPath, panelPath } from "./navigation";
import { pageMetadata } from "./content/seo";

function App() {
  const [activePanel, setPanel] = useState<PanelId>(() =>
    panelFromPath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => setPanel(panelFromPath(window.location.pathname));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const { title, description: text } = pageMetadata[activePanel];
    const url = new URL(panelPath(activePanel), window.location.origin).href;
    document.title = title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = text;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;
    const socialMetadata = [
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', text],
      ['meta[property="og:url"]', url],
      ['meta[name="twitter:title"]', title],
      ['meta[name="twitter:description"]', text],
    ] as const;
    for (const [selector, value] of socialMetadata) {
      const tag = document.querySelector<HTMLMetaElement>(selector);
      if (tag) tag.content = value;
    }
  }, [activePanel]);

  function setActivePanel(panel: PanelId) {
    const path = panelPath(panel);
    if (window.location.pathname !== path) window.history.pushState(null, "", path);
    setPanel(panel);
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header activePanel={activePanel} setActivePanel={setActivePanel} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "center",
        }}
      >
        <HeroSection
          activePanel={activePanel}
          setActivePanel={setActivePanel}
        />
      </Box>

      <Footer />
    </Box>
  );
}

export default App;
