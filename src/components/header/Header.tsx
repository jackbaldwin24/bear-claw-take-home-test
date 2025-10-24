import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { Milestones } from './Milestones';
import { JobTabs, type JobTabsProps } from './Tabs';
import type { Milestone } from '../../types';

const HIGHLIGHT_COLORS = ['blue', 'purple', 'green', 'orange'] as const;
const COLOR_MAP: Record<string, string> = {
  blue: '#1976d2',
  purple: '#9c27b0',
  green: '#2e7d32',
  orange: '#ed6c02',
};

export function Header({
  id,
  title,
  milestone,
  highlight,
  onTitleChange,
  onMilestoneChange,
  onHighlightChange,
  onSave,
  onCancel,
  onActions,
  snapshot,
}: {
  id: string;
  title: string;
  milestone: Milestone;
  highlight: string;
  onTitleChange: (s: string) => void;
  onMilestoneChange: (m: Milestone) => void;
  onHighlightChange: (c: string) => void;
  onSave: () => void;
  onCancel: () => void;
  onActions: (e: React.MouseEvent<HTMLButtonElement>) => void;
  snapshot: JobTabsProps['snapshot'];
}) {
  const [editingTitle, setEditingTitle] = React.useState(false);
  const [draftTitle, setDraftTitle] = React.useState(title);

  const [hlAnchor, setHlAnchor] = React.useState<null | HTMLElement>(null);
  const hlOpen = Boolean(hlAnchor);
  const openHlMenu = (e: React.MouseEvent<HTMLElement>) => setHlAnchor(e.currentTarget);
  const closeHlMenu = () => setHlAnchor(null);

  const dotColor = COLOR_MAP[highlight] ?? COLOR_MAP.blue;

  React.useEffect(() => {
    if (editingTitle) setDraftTitle(title);
  }, [editingTitle, title]);

  const commitTitle = () => {
    const next = draftTitle.trim();
    if (next) onTitleChange(next);
    setEditingTitle(false);
  };

  const cancelTitle = () => {
    setDraftTitle(title);
    setEditingTitle(false);
  };

  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: 0, borderColor: 'divider' }}>
      <Toolbar variant="dense" disableGutters sx={{ px: 1.5, py: 0.5, gap: 1 }}>
        {/* Left: Highlight + ID + Title */}
        <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0, mr: { xs: 1, md: 2 } }}>
          <Tooltip title="Change highlight">
            <IconButton
              size="small"
              onClick={openHlMenu}
              aria-label="Change highlight"
              aria-haspopup="menu"
              aria-expanded={hlOpen ? 'true' : undefined}
              aria-controls={hlOpen ? 'highlight-menu' : undefined}
              sx={{ width: 28, height: 28 }}
            >
              <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: dotColor }} />
            </IconButton>
          </Tooltip>

          <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
            {id}
          </Typography>

          <Menu
            id="highlight-menu"
            anchorEl={hlAnchor}
            open={hlOpen}
            onClose={closeHlMenu}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          >
            {HIGHLIGHT_COLORS.map((c) => (
              <MenuItem
                key={c}
                onClick={() => {
                  onHighlightChange(c);
                  closeHlMenu();
                }}
              >
                <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: COLOR_MAP[c], mr: 1 }} />
                <Typography sx={{ textTransform: 'capitalize' }}>{c}</Typography>
              </MenuItem>
            ))}
          </Menu>

          {!editingTitle ? (
            <Tooltip title="Click to edit" arrow>
              <Box
                onClick={() => setEditingTitle(true)}
                sx={{
                  ml: 1,
                  cursor: 'text',
                  overflow: 'hidden',
                  maxWidth: { xs: 170, sm: 280, md: 480 },
                  '&:hover .titleText': { textDecoration: 'underline' },
                }}
              >
                <Typography
                  className="titleText"
                  variant="h5"
                  sx={{
                    fontWeight: 600,
                    lineHeight: 1.25,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    fontSize: { xs: '1.1rem', sm: '1.3rem', md: '1.45rem' },
                  }}
                >
                  {title}
                </Typography>
              </Box>
            </Tooltip>
          ) : (
            <TextField
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              onBlur={commitTitle}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitTitle();
                if (e.key === 'Escape') cancelTitle();
              }}
              size="small"
              variant="standard"
              sx={{ minWidth: 240, maxWidth: 500 }}
              inputProps={{ 'aria-label': 'Edit title' }}
            />
          )}
        </Stack>

        {/* Center: Milestones */}
        <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <Milestones current={milestone} onChange={onMilestoneChange} />
        </Box>

        {/* Right: Actions */}
        <Stack direction="row" spacing={1} alignItems="center">
          <Button size="small" variant="text" onClick={(e) => onActions(e)}>Actions ▾</Button>
          <Button size="small" variant="outlined" onClick={onCancel}>Cancel</Button>
          <Button size="small" variant="contained" onClick={onSave}>Save</Button>
        </Stack>
      </Toolbar>

      {/* Tabs row inside header */}
      <Box sx={{ px: 1.5, pt: 0.5, pb: 0 }}>
        <JobTabs snapshot={snapshot} />
      </Box>
    </AppBar>
  );
}
