import React from 'react';
import { Box, Card, CardContent, Container, Grid2 as Grid, Typography, useTheme, alpha } from '@mui/material';
import SpeedOutlinedIcon from '@mui/icons-material/SpeedOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import { Language, PROFILE, UI_LABELS } from '../data/portfolioData';

interface AboutSectionProps {
  lang: Language;
}

const ICONS = [SpeedOutlinedIcon, CodeOutlinedIcon, DnsOutlinedIcon, AutoAwesomeOutlinedIcon];

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const theme = useTheme();

  return (
    <Box id="about" component="section" sx={{ py: { xs: 7, md: 9 } }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4.5 }}>
          <Typography variant="overline" color="primary">
            {UI_LABELS.sections.aboutEyebrow[lang]}
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.2rem' }, mt: 0.5 }}>
            {UI_LABELS.sections.aboutTitle[lang]}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {PROFILE.aboutStrengths.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <Grid key={item.title.en} size={{ xs: 12, md: 6 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      borderColor: alpha(theme.palette.primary.main, 0.45),
                    },
                  }}
                >
                  <CardContent sx={{ p: 3.25 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2.5,
                        display: 'grid',
                        placeItems: 'center',
                        bgcolor: alpha(theme.palette.primary.main, 0.12),
                        color: 'primary.main',
                        mb: 2,
                      }}
                    >
                      <Icon />
                    </Box>
                    <Typography variant="h6" gutterBottom>
                      {item.title[lang]}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
                      {item.desc[lang]}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};
