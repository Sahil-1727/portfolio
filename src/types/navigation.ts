export type PanelId = "home" | "about" | "skills" | "projects" | "certifications" | "contact";

export type CardPanelId = Exclude<PanelId, "home">;

export interface NavigationProps {
  activePanel: PanelId;
  setActivePanel: (panel: PanelId) => void;
}
