import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid2 as Grid,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
  useTheme,
  alpha,
} from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import {
  Language,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
  UI_LABELS,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  lang: Language;
}

type FilterKey = 'all' | ProjectCategory;

const FILTERS: FilterKey[] = ['all', 'cv', 'edge', 'llm', 'fullstack'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ lang }) => {
  const theme = useTheme();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.03 : 0.025),
        borderTop: `1px solid ${theme.palette.divider}`,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'flex-end' }}
          spacing={2}
          sx={{ mb: 4.5 }}
        >
          <Box>
            <Typography variant="overline" color="primary">
              {UI_LABELS.sections.projectsEyebrow[lang]}
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.2rem' }, mt: 0.5 }}>
              {UI_LABELS.sections.projectsTitle[lang]}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {FILTERS.map((key) => {
              const active = filter === key;
              return (
                <Chip
                  key={key}
                  label={UI_LABELS.filters[key][lang]}
                  onClick={() => setFilter(key)}
                  color={active ? 'primary' : 'default'}
                  variant={active ? 'filled' : 'outlined'}
                  sx={{
                    cursor: 'pointer',
                    fontWeight: active ? 600 : 500,
                  }}
                />
              );
            })}
          </Stack>
        </Stack>

        <Grid container spacing={3}>
          {visibleProjects.map((project) => (
            <Grid key={project.id} size={{ xs: 12, md: 6 }}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: alpha(theme.palette.primary.main, 0.5),
                    boxShadow: `0 12px 32px ${alpha(theme.palette.common.black, theme.palette.mode === 'dark' ? 0.35 : 0.08)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 3, flexGrow: 1 }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={1}
                    sx={{ mb: 1.5 }}
                  >
                    <Typography
                      variant="caption"
                      color="primary"
                      sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}
                    >
                      {project.code}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontFamily: '"JetBrains Mono", monospace' }}
                    >
                      {project.period}
                    </Typography>
                  </Stack>

                  <Typography variant="h6" sx={{ mb: 0.75, lineHeight: 1.35 }}>
                    {project.title[lang]}
                  </Typography>

                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                    {project.affiliation[lang]}
                  </Typography>

                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.75,
                      px: 1.5,
                      py: 0.65,
                      mb: 2,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.success.main, 0.1),
                      border: `1px solid ${alpha(theme.palette.success.main, 0.28)}`,
                      color: theme.palette.success.main,
                    }}
                  >
                    <AutoAwesomeOutlinedIcon sx={{ fontSize: 16 }} />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: 'inherit' }}>
                      {project.highlightMetric[lang]}
                    </Typography>
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75, mb: 2.5 }}>
                    {project.summary[lang]}
                  </Typography>

                  <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                    {project.techStack.slice(0, 7).map((tech) => (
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
                    {project.techStack.length > 7 && (
                      <Chip
                        label={`+${project.techStack.length - 7}`}
                        size="small"
                        variant="outlined"
                        sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.72rem' }}
                      />
                    )}
                  </Stack>
                </CardContent>

                <Divider />

                <CardActions sx={{ px: 3, py: 1.75, justifyContent: 'space-between' }}>
                  <Button
                    size="small"
                    startIcon={<InfoOutlinedIcon />}
                    onClick={() => setSelected(project)}
                  >
                    {UI_LABELS.modal.viewDetails[lang]}
                  </Button>
                  {project.demoUrl && (
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<OpenInNewIcon fontSize="small" />}
                    >
                      {project.demoLabel ? project.demoLabel[lang] : 'Live Demo'}
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: 'block', mt: 3.5, lineHeight: 1.65 }}
        >
          {UI_LABELS.sections.projectsNda[lang]}
        </Typography>
      </Container>

      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        maxWidth="md"
        fullWidth
        scroll="paper"
      >
        {selected && (
          <>
            <DialogTitle sx={{ pr: 6 }}>
              <Typography
                variant="caption"
                color="primary"
                sx={{ fontFamily: '"JetBrains Mono", monospace', display: 'block', mb: 0.5 }}
              >
                {selected.code} · {selected.period}
              </Typography>
              <Typography variant="h6" component="div">
                {selected.title[lang]}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {selected.affiliation[lang]} — {selected.role[lang]}
              </Typography>
              <IconButton
                aria-label="close"
                onClick={() => setSelected(null)}
                sx={{ position: 'absolute', right: 12, top: 12 }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent dividers>
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle2" color="primary" gutterBottom>
                    {UI_LABELS.modal.overview[lang]}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
                    {selected.summary[lang]}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle2" color="primary" gutterBottom>
                    {UI_LABELS.modal.challenge[lang]}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
                    {selected.challenge[lang]}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle2" color="primary" gutterBottom>
                    {UI_LABELS.modal.responsibilities[lang]}
                  </Typography>
                  <List dense disablePadding>
                    {selected.responsibilities[lang].map((item) => (
                      <ListItem key={item} alignItems="flex-start" sx={{ px: 0, py: 0.4 }}>
                        <ListItemIcon sx={{ minWidth: 28, mt: 0.4 }}>
                          <CheckCircleOutlineIcon fontSize="small" color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={item}
                          primaryTypographyProps={{ variant: 'body2', color: 'text.secondary', lineHeight: 1.65 }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>

                <Box>
                  <Typography variant="subtitle2" color="success.main" gutterBottom>
                    {UI_LABELS.modal.results[lang]}
                  </Typography>
                  <List dense disablePadding>
                    {selected.results[lang].map((item) => (
                      <ListItem key={item} alignItems="flex-start" sx={{ px: 0, py: 0.4 }}>
                        <ListItemIcon sx={{ minWidth: 28, mt: 0.4 }}>
                          <AutoAwesomeOutlinedIcon fontSize="small" color="success" />
                        </ListItemIcon>
                        <ListItemText
                          primary={item}
                          primaryTypographyProps={{ variant: 'body2', fontWeight: 500, lineHeight: 1.65 }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>

                <Box>
                  <Typography variant="subtitle2" color="primary" gutterBottom>
                    {UI_LABELS.modal.techStack[lang]}
                  </Typography>
                  <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                    {selected.techStack.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem' }}
                      />
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </DialogContent>

            <DialogActions sx={{ px: 3, py: 2 }}>
              {selected.demoUrl && (
                <Button
                  variant="contained"
                  href={selected.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  endIcon={<OpenInNewIcon fontSize="small" />}
                >
                  {selected.demoLabel ? selected.demoLabel[lang] : 'Live Demo'}
                </Button>
              )}
              <Button onClick={() => setSelected(null)}>{UI_LABELS.modal.close[lang]}</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};
