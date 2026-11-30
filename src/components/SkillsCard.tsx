import type { ReactNode } from "react";
import { Box, Chip, Divider, Stack, Typography } from "@mui/material";

import StorageIcon from "@mui/icons-material/Storage";
import PsychologyIcon from "@mui/icons-material/Psychology";
import TerminalIcon from "@mui/icons-material/Terminal";
import BuildIcon from "@mui/icons-material/Build";
import SchoolIcon from "@mui/icons-material/School";
import WifiIcon from "@mui/icons-material/Wifi";
import DnsIcon from "@mui/icons-material/Dns";
import LiquidGlassCard from "./LiquidGlassCard";
import profile from "../content/profile";
import uiText from "../content/uiText";
import type { SkillGroupId } from "../content/types";

const skillIcons = {
  languages: <TerminalIcon />,
  datascience: <PsychologyIcon />,
  frameworks: <DnsIcon />,
  databases: <StorageIcon />,
  tools: <BuildIcon />,
  concepts: <SchoolIcon />,
  iot: <WifiIcon />,
} satisfies Record<SkillGroupId, ReactNode>;

function SkillsCard() {
  return (
    <LiquidGlassCard
      sx={{
        p: { xs: 2, sm: 3, md: 4 },
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        height: { md: "75vh" },
        maxHeight: { xs: "calc(var(--panel-viewport-height) - 120px)", sm: "calc(var(--panel-viewport-height) - 140px)", md: "none" },
        overflowY: "auto",
        backgroundColor: "#fafafa",
      }}
    >
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            {uiText.skills.heading}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.5 }}>
            {uiText.skills.introduction}
          </Typography>
        </Box>

        <Divider />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 2.5,
            alignItems: "stretch",
          }}
        >
          {profile.skillGroups.map((group) => (
            <Box
              key={group.title}
              sx={{
                p: 2,
                minWidth: 0,
                borderRadius: 3,
                backgroundColor: "white",
                border: "1px solid",
                borderColor: "divider",
                transition: "transform 180ms ease, box-shadow 180ms ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: 3,
                },
              }}
            >
              <Stack direction="row" spacing={1.5}>
                <Box
                  sx={{
                    color: "primary.main",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {skillIcons[group.id]}
                </Box>

                <Typography variant="h6">{group.title}</Typography>
              </Stack>

              <Stack
                direction="row"
                spacing={1}
                useFlexGap
                sx={{ mt: 2, flexWrap: "wrap" }}
              >
                {group.skills.map((skill) => (
                  <Chip
                    key={skill}
                    label={skill}
                    variant="outlined"
                    sx={{
                      fontWeight: 600,
                      borderRadius: 2,
                    }}
                  />
                ))}
              </Stack>
            </Box>
          ))}
        </Box>
      </Stack>
    </LiquidGlassCard>
  );
}

export default SkillsCard;
