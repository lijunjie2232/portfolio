import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Grid2 as Grid,
  LinearProgress,
  Stack,
  Typography,
  useTheme,
  alpha,
} from '@mui/material';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import TranslateIcon from '@mui/icons-material/Translate';
import {
  CERTIFICATIONS,
  Language,
  LANGUAGES,
  SKILL_GROUPS,
  UI_LABELS,
} from '../data/portfolioData';

interface SkillsCredentialsSectionProps {
  lang: Language;
}

export const SkillsCredentialsSection: React.FC<SkillsCredentialsSectionProps> = ({ lang }) => {
  const theme = useTheme();

  return (
    <>
      <Box id="skills" component="section" sx={{ py: { xs: 7, md: 10 } }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 4.5 }}>
            <Typography variant="overline" color="primary">
              {UI_LABELS.sections.skillsEyebrow[lang]}
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.2rem' }, mt: 0.5 }}>
              {UI_LABELS.sections.skillsTitle[lang]}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {SKILL_GROUPS.map((group) => (
              <Grid key={group.id} size={{ xs: 12, md: 6, lg: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    '&:hover': {
                      borderColor: alpha(theme.palette.primary.main, 0.45),
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      spacing={1}
                      sx={{ mb: 1 }}
                    >
                      <Typography variant="subtitle1" fontWeight={700}>
                        {group.title[lang]}
                      </Typography>
                      <Chip
                        label={group.experience[lang]}
                        size="small"
                        sx={{
                          fontSize: '0.7rem',
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          color: 'primary.main',
                        }}
                      />
                    </Stack>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.65 }}>
                      {group.description[lang]}
                    </Typography>

                    <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                      {group.skills.map((skill) => (
                        <Chip
                          key={skill}
                          label={skill}
                          size="small"
                          sx={{
                            fontFamily: '"JetBrains Mono", monospace',
                            fontSize: '0.73rem',
                            bgcolor: alpha(theme.palette.text.primary, 0.06),
                          }}
                        />
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box
        id="credentials"
        component="section"
        sx={{
          py: { xs: 7, md: 10 },
          bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.03 : 0.025),
          borderTop: `1px solid ${theme.palette.divider}`,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ mb: 4.5 }}>
            <Typography variant="overline" color="primary">
              {UI_LABELS.sections.credentialsEyebrow[lang]}
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.2rem' }, mt: 0.5 }}>
              {UI_LABELS.sections.credentialsTitle[lang]}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Card elevation={0} sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2.5 }}>
                    <VerifiedOutlinedIcon color="primary" />
                    <Typography variant="h6">
                      {lang === 'ja' ? '資格・認定' : 'Certifications'}
                    </Typography>
                  </Stack>

                  <Stack spacing={1.75}>
                    {CERTIFICATIONS.map((cert) => (
                      <Box
                        key={cert.name.en}
                        sx={{
                          p: 1.75,
                          borderRadius: 2.5,
                          bgcolor: alpha(theme.palette.text.primary, 0.03),
                          border: `1px solid ${theme.palette.divider}`,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 2,
                        }}
                      >
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {cert.name[lang]}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {cert.issuer}
                          </Typography>
                        </Box>
                        <Chip
                          label={cert.date}
                          size="small"
                          sx={{
                            fontFamily: '"JetBrains Mono", monospace',
                            fontSize: '0.73rem',
                            flexShrink: 0,
                          }}
                        />
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <Card elevation={0} sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2.5 }}>
                    <TranslateIcon color="secondary" />
                    <Typography variant="h6">
                      {lang === 'ja' ? '語学力（3言語対応）' : 'Languages (Trilingual)'}
                    </Typography>
                  </Stack>

                  <Stack spacing={3}>
                    {LANGUAGES.map((item) => (
                      <Box key={item.language.en}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.75 }}>
                          <Typography variant="subtitle2" fontWeight={700}>
                            {item.language[lang]}
                          </Typography>
                          <Typography variant="caption" color="primary.main" fontWeight={600}>
                            {item.level[lang]}
                          </Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={item.percent}
                          sx={{
                            height: 7,
                            borderRadius: 99,
                            mb: 1,
                            bgcolor: alpha(theme.palette.primary.main, 0.14),
                          }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.55, display: 'block' }}>
                          {item.detail[lang]}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};
