import React, { useState } from 'react';
import {
  Box,
  Button,
  Container,
  Paper,
  Snackbar,
  Stack,
  Typography,
  useTheme,
  alpha,
} from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import GitHubIcon from '@mui/icons-material/GitHub';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import { Language, PROFILE, UI_LABELS } from '../data/portfolioData';

interface ContactFooterProps {
  lang: Language;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ lang }) => {
  const theme = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <Box id="contact" component="footer" sx={{ pt: { xs: 7, md: 10 }, pb: 5 }}>
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3.5, md: 5.5 },
            textAlign: 'center',
            borderRadius: 4,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.primary.main,
              0.08
            )}, ${alpha(theme.palette.secondary.main, 0.08)})`,
          }}
        >
          <Typography variant="overline" color="primary">
            {UI_LABELS.sections.contactEyebrow[lang]}
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.7rem', md: '2.2rem' }, mt: 0.5, mb: 1.5 }}>
            {UI_LABELS.sections.contactTitle[lang]}
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 640, mx: 'auto', mb: 3.5, lineHeight: 1.75 }}
          >
            {UI_LABELS.sections.contactDesc[lang]}
          </Typography>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            justifyContent="center"
            alignItems="center"
            sx={{ mb: 3.5 }}
          >
            <Button
              variant="contained"
              size="large"
              href={`mailto:${PROFILE.email}`}
              startIcon={<EmailOutlinedIcon />}
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                color: '#fff',
              }}
            >
              {UI_LABELS.contact.sendEmail[lang]} ({PROFILE.email})
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={handleCopyEmail}
              startIcon={<ContentCopyIcon />}
            >
              {UI_LABELS.contact.copyEmail[lang]}
            </Button>
          </Stack>

          <Stack direction="row" spacing={1.5} justifyContent="center" flexWrap="wrap" useFlexGap>
            <Button
              size="small"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<GitHubIcon />}
              sx={{ color: 'text.primary' }}
            >
              GitHub
            </Button>
            <Button
              size="small"
              href={PROFILE.blog}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<ArticleOutlinedIcon />}
              sx={{ color: 'text.primary' }}
            >
              {UI_LABELS.hero.techBlog[lang]}
            </Button>
            <Button
              size="small"
              href={PROFILE.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<RocketLaunchOutlinedIcon />}
              sx={{ color: 'text.primary' }}
            >
              Hugging Face Spaces
            </Button>
            <Button
              size="small"
              href={PROFILE.arxiv}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<MenuBookOutlinedIcon />}
              sx={{ color: 'text.primary' }}
            >
              arXiv:2507.13359
            </Button>
          </Stack>
        </Paper>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={1}
          sx={{ mt: 5, pt: 3, borderTop: `1px solid ${theme.palette.divider}` }}
        >
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} {PROFILE.nameJa} ({PROFILE.nameEn}). Built with React & Material UI.
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            Tokyo, Japan · Deployed on Cloudflare Pages
          </Typography>
        </Stack>
      </Container>

      <Snackbar
        open={copied}
        autoHideDuration={2600}
        onClose={() => setCopied(false)}
        message={UI_LABELS.contact.copied[lang]}
      />
    </Box>
  );
};
