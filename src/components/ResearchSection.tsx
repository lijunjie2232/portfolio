import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
  useTheme,
  alpha,
} from '@mui/material';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { Language, RESEARCH_ITEMS, UI_LABELS } from '../data/portfolioData';

interface ResearchSectionProps {
  lang: Language;
}

export const ResearchSection: React.FC<ResearchSectionProps> = ({ lang }) => {
  const theme = useTheme();

  return (
    <Box id="research" component="section" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4.5 }}>
          <Typography variant="overline" color="primary">
            {UI_LABELS.sections.researchEyebrow[lang]}
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.2rem' }, mt: 0.5 }}>
            {UI_LABELS.sections.researchTitle[lang]}
          </Typography>
        </Box>

        <Stack spacing={3}>
          {RESEARCH_ITEMS.map((item) => (
            <Card
              key={item.id}
              elevation={0}
              sx={{
                '&:hover': {
                  borderColor: alpha(theme.palette.secondary.main, 0.5),
                },
              }}
            >
              <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  spacing={1}
                  sx={{ mb: 1.5 }}
                >
                  <Chip
                    icon={<MenuBookOutlinedIcon sx={{ fontSize: '16px !important' }} />}
                    label={item.badge[lang]}
                    size="small"
                    sx={{
                      bgcolor: alpha(theme.palette.secondary.main, 0.14),
                      color: 'secondary.main',
                      fontWeight: 600,
                    }}
                  />
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    {item.period} · {item.institution[lang]}
                  </Typography>
                </Stack>

                <Typography variant="h6" sx={{ mb: 0.5 }}>
                  {item.title[lang]}
                </Typography>
                <Typography variant="body2" color="primary.main" sx={{ mb: 1.5, fontWeight: 500 }}>
                  {item.subtitle[lang]}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75, mb: 2 }}>
                  {item.summary[lang]}
                </Typography>

                <List dense disablePadding sx={{ mb: 2.25 }}>
                  {item.highlights[lang].map((bullet) => (
                    <ListItem key={bullet} alignItems="flex-start" sx={{ px: 0, py: 0.35 }}>
                      <ListItemIcon sx={{ minWidth: 26, mt: 0.35 }}>
                        <CheckCircleOutlineIcon sx={{ fontSize: 17 }} color="secondary" />
                      </ListItemIcon>
                      <ListItemText
                        primary={bullet}
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary', lineHeight: 1.6 }}
                      />
                    </ListItem>
                  ))}
                </List>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  spacing={2}
                >
                  <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                    {item.techStack.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        sx={{
                          fontFamily: '"JetBrains Mono", monospace',
                          fontSize: '0.72rem',
                          bgcolor: alpha(theme.palette.text.primary, 0.06),
                        }}
                      />
                    ))}
                  </Stack>

                  {item.linkUrl && (
                    <Button
                      variant="outlined"
                      color="secondary"
                      size="small"
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<OpenInNewIcon fontSize="small" />}
                      sx={{ flexShrink: 0 }}
                    >
                      {item.linkLabel ? item.linkLabel[lang] : 'Read Paper'}
                    </Button>
                  )}
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};
