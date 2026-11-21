import { AppBar, Box, Button, Container, Toolbar } from "@mui/material";
import type { MouseEvent } from "react";
import uiText from "../content/uiText";
import type { NavigationProps } from "../types/navigation";
import type { PanelId } from "../types/navigation";
import { panelPath } from "../navigation";

function Header({ activePanel, setActivePanel }: NavigationProps) {
  const buttonWidth = 96;
  const gap = 24;
  const activeIndex = uiText.navigation.findIndex(
    (item) => item.value === activePanel,
  );

  function handleNavigation(event: MouseEvent<HTMLAnchorElement>, panel: PanelId) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setActivePanel(panel);
  }

  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{ backgroundColor: "white", color: "text.primary" }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 1, md: 3 } }}>

        {/* ── MOBILE/TABLET nav: evenly spaced, full width ── */}
        <Toolbar
          disableGutters
          sx={{ display: { xs: "flex", md: "none" }, justifyContent: "stretch", minHeight: { xs: "48px !important", sm: "56px !important" } }}
        >
          <Box component="nav" aria-label="Primary" sx={{ display: "flex", width: "100%", gap: { xs: "3px", sm: "6px" }, overflowX: "auto", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}>
            {uiText.navigation.map((item) => (
              <Button
                key={item.value}
                href={panelPath(item.value)}
                onClick={(event) => handleNavigation(event, item.value)}
                aria-current={activePanel === item.value ? "page" : undefined}
                aria-label={item.value === "certifications" ? "Certifications" : undefined}
                sx={{
                  flex: { xs: "0 0 auto", sm: 1 },
                  minWidth: { xs: 60, sm: 0 },
                  height: { xs: "44px", sm: "44px" },
                  px: { xs: 0.5, sm: 0 },
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: { xs: "12px", sm: "13px" },
                  fontWeight: 600,
                  letterSpacing: 0,
                  whiteSpace: "nowrap",
                  color: activePanel === item.value ? "white" : "text.secondary",
                  backgroundColor: activePanel === item.value ? "primary.main" : "transparent",
                  transition: "all 200ms ease",
                  "&:hover": {
                    backgroundColor: activePanel === item.value ? "primary.dark" : "grey.100",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>

        {/* ── DESKTOP nav: original sliding pill ── */}
        <Toolbar
          disableGutters
          sx={{ display: { xs: "none", md: "flex" }, justifyContent: "center" }}
        >
          <Box
            component="nav"
            aria-label="Primary"
            sx={{
              position: "relative",
              display: "flex",
              gap: `${gap}px`,
              alignSelf: "stretch",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                left: 0,
                width: `${buttonWidth}px`,
                height: "44px",
                borderRadius: 2,
                backgroundColor: "primary.main",
                transform: `translateX(${activeIndex * (buttonWidth + gap)}px)`,
                transition: "transform 300ms ease",
                zIndex: 0,
              }}
            />
            {uiText.navigation.map((item) => (
              <Button
                key={item.value}
                href={panelPath(item.value)}
                onClick={(event) => handleNavigation(event, item.value)}
                aria-current={activePanel === item.value ? "page" : undefined}
                aria-label={item.value === "certifications" ? "Certifications" : undefined}
                sx={{
                  width: `${buttonWidth}px`,
                  height: "44px",
                  px: 2,
                  zIndex: 1,
                  color: activePanel === item.value ? "white" : "text.primary",
                  textTransform: "none",
                  fontSize: "16px",
                  fontWeight: 600,
                  fontFamily: "Arial, sans-serif",
                  borderRadius: 2,
                  transition: "color 250ms ease",
                  "&:hover": { backgroundColor: "transparent" },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>

      </Container>
    </AppBar>
  );
}

export default Header;
