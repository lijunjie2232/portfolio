import React from 'react';
import {
  Box,
  Button,
  Chip,
  Container,
  Grid2 as Grid,
  Paper,
  Stack,
  Typography,
  useTheme,
  alpha,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { IMPACT_METRICS, Language, PROFILE, UI_LABELS } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      id="top"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 7, md: 11 },
        pb: { xs: 7, md: 10 },
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(circle at 18% 20%, ${alpha(
            theme.palette.primary.main,
            isDark ? 0.16 : 0.12
          )} 0%, transparent 45%), radial-gradient(circle at 82% 15%, ${alpha(
            theme.palette.secondary.main,
            isDark ? 0.16 : 0.1
          )} 0%, transparent 42%)`,
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Stack spacing={3} maxWidth={860}>
          <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap alignItems="center">
            <Chip
              icon={
                <FiberManualRecordIcon
                  sx={{ fontSize: '10px !important', color: `${theme.palette.success.main} !important` }}
                />
              }
              label={PROFILE.availability[lang]}
              size="small"
              sx={{
                bgcolor: alpha(theme.palette.success.main, 0.12),
                color: theme.palette.success.main,
                border: `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
                fontWeight: 600,
              }}
            />
            <Chip
              icon={<LocationOnOutlinedIcon sx={{ fontSize: '15px !important' }} />}
              label={PROFILE.location[lang]}
              size="small"
              variant="outlined"
              sx={{ borderColor: theme.palette.divider, color: 'text.secondary' }}
            />
          </Stack>

          <Box>
            <Typography
              variant="overline"
              color="primary"
              sx={{ display: 'block', mb: 1, fontSize: '0.82rem' }}
            >
              {PROFILE.nameJa} · {PROFILE.nameEn} ({PROFILE.nameFurigana})
            </Typography>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2rem', sm: '2.75rem', md: '3.25rem' },
                whiteSpace: 'pre-line',
                background: isDark
                  ? 'linear-gradient(120deg, #F8FAFC 25%, #7DD3FC 70%, #A5B4FC 100%)'
                  : 'linear-gradient(120deg, #0F172A 25%, #0284C7 75%, #4F46E5 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {PROFILE.heroHeadline[lang]}
            </Typography>
          </Box>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: { xs: '1rem', md: '1.08rem' }, lineHeight: 1.8, maxWidth: 780 }}
          >
            {PROFILE.heroBio[lang]}
          </Typography>

          <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={{ pt: 1 }}>
            <Button
              variant="contained"
              size="large"
              href="#projects"
              endIcon={<ArrowForwardIcon />}
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                color: '#fff',
                boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.28)}`,
              }}
            >
              {UI_LABELS.hero.viewProjects[lang]}
            </Button>
            <Button
              variant="outlined"
              size="large"
              href="#contact"
              startIcon={<EmailOutlinedIcon />}
            >
              {UI_LABELS.hero.contactMe[lang]}
            </Button>
            <Button
              variant="text"
              size="large"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<GitHubIcon />}
              sx={{ color: 'text.primary' }}
            >
              GitHub
            </Button>
            <Button
              variant="text"
              size="large"
              href={PROFILE.blog}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<ArticleOutlinedIcon />}
              sx={{ color: 'text.primary' }}
            >
              {UI_LABELS.hero.techBlog[lang]}
            </Button>
            <Button
              variant="text"
              size="large"
              href={PROFILE.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<RocketLaunchOutlinedIcon />}
              sx={{ color: 'text.primary' }}
            >
              HF Spaces
            </Button>
          </Stack>
        </Stack>

        <Grid container spacing={2} sx={{ mt: { xs: 5, md: 7 } }}>
          {IMPACT_METRICS.map((metric) => (
            <Grid key={metric.value} size={{ xs: 6, md: 3 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  height: '100%',
                  bgcolor: alpha(theme.palette.background.paper, isDark ? 0.72 : 0.9),
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 700,
                    fontSize: { xs: '1.45rem', md: '1.85rem' },
                    color: 'primary.main',
                    mb: 0.5,
                  }}
                >
                  {metric.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.45 }}>
                  {metric.label[lang]}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
