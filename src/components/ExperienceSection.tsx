import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  Typography,
  useTheme,
  alpha,
} from '@mui/material';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import { Language, TIMELINE, TimelineItem, UI_LABELS } from '../data/portfolioData';

interface ExperienceSectionProps {
  lang: Language;
}

const getTypeMeta = (type: TimelineItem['type'], lang: Language) => {
  switch (type) {
    case 'work':
      return {
        icon: WorkOutlineIcon,
        label: lang === 'ja' ? '職歴・インターン' : 'Industry Experience',
        colorKey: 'primary' as const,
      };
    case 'infra':
      return {
        icon: StorageOutlinedIcon,
        label: lang === 'ja' ? 'インフラ管理' : 'Infrastructure Lead',
        colorKey: 'success' as const,
      };
    default:
      return {
        icon: SchoolOutlinedIcon,
        label: lang === 'ja' ? '学歴' : 'Education',
        colorKey: 'secondary' as const,
      };
  }
};

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ lang }) => {
  const theme = useTheme();

  return (
    <Box
      id="experience"
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: alpha(theme.palette.secondary.main, theme.palette.mode === 'dark' ? 0.03 : 0.02),
        borderTop: `1px solid ${theme.palette.divider}`,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 4.5 }}>
          <Typography variant="overline" color="primary">
            {UI_LABELS.sections.experienceEyebrow[lang]}
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.2rem' }, mt: 0.5 }}>
            {UI_LABELS.sections.experienceTitle[lang]}
          </Typography>
        </Box>

        <Box
          sx={{
            position: 'relative',
            pl: { xs: 2.5, md: 4 },
            '&::before': {
              content: '""',
              position: 'absolute',
              left: { xs: 7, md: 13 },
              top: 8,
              bottom: 8,
              width: 2,
              bgcolor: theme.palette.divider,
            },
          }}
        >
          <Stack spacing={3}>
            {TIMELINE.map((item) => {
              const meta = getTypeMeta(item.type, lang);
              const Icon = meta.icon;
              const accent = theme.palette[meta.colorKey].main;

              return (
                <Box key={item.id} sx={{ position: 'relative' }}>
                  <Box
                    sx={{
                      position: 'absolute',
                      left: { xs: -25, md: -31 },
                      top: 22,
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      bgcolor: accent,
                      border: `3px solid ${theme.palette.background.default}`,
                      boxShadow: `0 0 0 2px ${alpha(accent, 0.35)}`,
                    }}
                  />

                  <Card elevation={0}>
                    <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        justifyContent="space-between"
                        alignItems={{ xs: 'flex-start', sm: 'center' }}
                        spacing={1}
                        sx={{ mb: 1.25 }}
                      >
                        <Chip
                          icon={<Icon sx={{ fontSize: '15px !important' }} />}
                          label={meta.label}
                          size="small"
                          sx={{
                            bgcolor: alpha(accent, 0.12),
                            color: accent,
                            fontWeight: 600,
                          }}
                        />
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontFamily: '"JetBrains Mono", monospace' }}
                        >
                          {item.period} · {item.location[lang]}
                        </Typography>
                      </Stack>

                      <Typography variant="h6" sx={{ mb: 0.4 }}>
                        {item.title[lang]}
                      </Typography>
                      <Typography variant="body2" color="primary.main" sx={{ mb: 1.25, fontWeight: 500 }}>
                        {item.organization[lang]}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, mb: 1.5 }}>
                        {item.description[lang]}
                      </Typography>

                      <Box component="ul" sx={{ m: 0, pl: 2.25, mb: 2, color: 'text.secondary' }}>
                        {item.bullets[lang].map((b) => (
                          <Box component="li" key={b} sx={{ mb: 0.45, fontSize: '0.875rem', lineHeight: 1.6 }}>
                            {b}
                          </Box>
                        ))}
                      </Box>

                      <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                        {item.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            variant="outlined"
                            sx={{
                              fontFamily: '"JetBrains Mono", monospace',
                              fontSize: '0.72rem',
                              borderColor: theme.palette.divider,
                            }}
                          />
                        ))}
                      </Stack>
                    </CardContent>
                  </Card>
                </Box>
              );
            })}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};
