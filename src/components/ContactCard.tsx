import { useState, type FormEvent } from "react";

import {
  Box,
  Button,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import LaunchIcon from "@mui/icons-material/Launch";
import LiquidGlassCard from "./LiquidGlassCard";
import profile from "../content/profile";
import uiText from "../content/uiText";

function ContactCard() {
  const [status, setStatus] = useState("");
  const [statusKind, setStatusKind] = useState<"success" | "error" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactLinks = [
    {
      label: uiText.contact.emailLabel,
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: <EmailIcon />,
    },
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    setStatus(uiText.contact.sending);
    setStatusKind(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || result.success !== true) throw new Error("Submission failed");

      setStatus(uiText.contact.sentSuccessfully);
      setStatusKind("success");
      form.reset();
    } catch {
      setStatus(uiText.contact.sendFailed);
      setStatusKind("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <LiquidGlassCard
      sx={{
        p: { xs: 2, sm: 3, md: 4 },
        borderRadius: 4,
        height: { md: "75vh" },
        maxHeight: { xs: "calc(var(--panel-viewport-height) - 120px)", sm: "calc(var(--panel-viewport-height) - 140px)", md: "none" },
        overflow: "auto",
        border: "1px solid",
        borderColor: "divider",
        backgroundColor: "#fafafa",
      }}
    >
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            {uiText.contact.heading}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.5 }}>
            {profile.contact.introduction}
          </Typography>
        </Box>

        <Divider />

        <Stack spacing={2}>
          {contactLinks.map((item) => (
            <Button
              key={item.label}
              href={item.href}
              startIcon={item.icon}
              endIcon={<LaunchIcon fontSize="small" sx={{ color: "primary.main", opacity: 0.7 }} />}
              sx={{
                justifyContent: "flex-start",
                textTransform: "none",
                p: 2,
                borderRadius: 3,
                backgroundColor: "#f0f7ff",
                border: "1px solid",
                borderColor: "primary.light",
                borderLeft: "4px solid",
                borderLeftColor: "primary.main",
                color: "text.primary",
                cursor: "pointer",
                transition: "transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease",
                "& .MuiButton-startIcon": { color: "primary.main" },
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 6px 20px rgba(25,118,210,0.15)",
                  backgroundColor: "#e3f0ff",
                  borderColor: "primary.main",
                  borderLeftColor: "primary.main",
                },
              }}
            >
              <Box sx={{ textAlign: "left", flex: 1 }}>
                <Typography sx={{ fontWeight: 600, color: "primary.main", fontSize: "0.85rem", lineHeight: 1.2 }}>
                  {item.label}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                  {item.value}
                </Typography>
              </Box>
            </Button>
          ))}
        </Stack>

        <Divider />

        <Box
          component="form"
          action="https://api.web3forms.com/submit"
          method="POST"
          onSubmit={handleSubmit}
        >
          <Typography variant="h6" sx={{ mb: 2 }}>
            {uiText.contact.quickMessageHeading}
          </Typography>

          <input
            type="hidden"
            name="access_key"
            value="3bf68035-6f45-467a-a370-9b3a63fb96c4"
          />

          <input
            type="hidden"
            name="subject"
            value={profile.contact.formSubject}
          />

          <input type="checkbox" name="botcheck" style={{ display: "none" }} />

          <Stack spacing={2}>
            <TextField
              name="name"
              label={uiText.contact.nameLabel}
              fullWidth
              size="small"
            />

            <TextField
              name="email"
              label={uiText.contact.emailFieldLabel}
              type="email"
              fullWidth
              size="small"
              required
            />

            <TextField
              name="message"
              label={uiText.contact.messageLabel}
              fullWidth
              multiline
              minRows={4}
              required
            />

            <Stack direction="row" spacing={2} sx={{ alignItems: "center", flexWrap: "wrap", gap: 1 }}>
              <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2,
                  px: 3,
                }}
              >
                {isSubmitting
                  ? uiText.contact.sending
                  : uiText.contact.sendMessage}
              </Button>

              {status && (
                <Typography
                  variant="body2"
                  role={statusKind === "error" ? "alert" : "status"}
                  sx={{
                    color: statusKind === "success"
                      ? "success.main"
                      : statusKind === "error" ? "error.main" : "text.secondary",
                    fontWeight: 600,
                  }}
                >
                  {status}
                </Typography>
              )}
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {uiText.contact.helperText}
            </Typography>
          </Stack>
        </Box>
      </Stack>
    </LiquidGlassCard>
  );
}

export default ContactCard;
