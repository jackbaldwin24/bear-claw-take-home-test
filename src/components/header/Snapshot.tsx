import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import type { Priority } from '../../types';

export type SnapshotProps = {
  statusAccepting: boolean;
  open: 0 | 1;
  published: boolean;
  priority: Priority;
  onToggleStatus: () => void;
  onToggleOpen: () => void;
  onTogglePublished: () => void;
  onPriorityChange: (p: Priority) => void;
  variant?: 'default' | 'compact';
};

export function Snapshot({
  statusAccepting,
  open,
  published,
  priority,
  onToggleStatus,
  onToggleOpen,
  onTogglePublished,
  onPriorityChange,
  variant = 'default',
}: SnapshotProps) {
  const compact = variant === 'compact';
  const isOpen = open === 1;
  const accepting = statusAccepting && isOpen;
  const priorities: Priority[] = ['Hot', 'Warm', 'Cold'];

  return (
    <Stack
      direction="row"
      spacing={compact ? 1 : 1.5}
      alignItems="center"
      sx={{
        border: compact ? 0 : 1,
        borderColor: 'divider',
        borderRadius: 1,
        p: compact ? 0.5 : 1.5,
        bgcolor: compact ? 'transparent' : 'background.paper',
        flexWrap: 'wrap',
      }}
      role="group"
      aria-label="Snapshot"
    >
      {/* Open/Closed */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 0.5 }} role="group" aria-label="Open/Closed">
        <ToggleButtonGroup
          exclusive
          size={compact ? 'small' : 'medium'}
          value={isOpen ? 'Open' : 'Closed'}
          onChange={(_, v: 'Open' | 'Closed' | null) => {
            if (!v) return;
            const wantOpen = v === 'Open';
            if (wantOpen !== isOpen) onToggleOpen();
          }}
          sx={{
            mx: 0,
            '& .MuiToggleButton-root': {
              textTransform: 'none',
              px: compact ? 1.25 : 2.25,
              py: compact ? 0.25 : 0.5,
              fontSize: compact ? 12 : 14,
              borderRadius: 2,
              '&:hover': { bgcolor: 'primary.light' },
            },
            '& .Mui-selected': { fontWeight: 600 },
          }}
        >
          <ToggleButton value="Open" selected={isOpen} disableRipple>Open</ToggleButton>
          <ToggleButton value="Closed" selected={!isOpen} disableRipple>Closed</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Divider orientation="vertical" flexItem sx={{ mx: compact ? 0.5 : 1 }} />

      {/* Status */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 0.5 }} role="group" aria-label="Status">
        <Tooltip title={isOpen ? 'Toggle accepting' : "Closed jobs can’t accept candidates"}>
          <span>
            <FormControlLabel
              control={<Switch size="small" checked={accepting} onChange={onToggleStatus} disabled={!isOpen} disableRipple sx={{ '&:hover': { bgcolor: 'transparent' } }} />}
              label="Accepting"
              sx={{ m: 0, '& .MuiFormControlLabel-label': { color: accepting ? 'text.primary' : 'text.disabled' } }}
            />
          </span>
        </Tooltip>
      </Box>

      <Divider orientation="vertical" flexItem sx={{ mx: compact ? 0.5 : 1 }} />

      {/* Published */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 0.5 }} role="group" aria-label="Published">
        <FormControlLabel
          control={<Switch size="small" checked={published} onChange={onTogglePublished} disableRipple sx={{ '&:hover': { bgcolor: 'transparent' } }} />}
          label="Published"
          sx={{ m: 0, '& .MuiFormControlLabel-label': { color: published ? 'text.primary' : 'text.disabled' } }}
        />
      </Box>

      <Divider orientation="vertical" flexItem sx={{ mx: compact ? 0.5 : 1 }} />


      {/* Priority */}
      <Box role="radiogroup" aria-label="Priority" sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 0.5 }}>
        <Typography variant={compact ? 'caption' : 'body2'} color="text.secondary" sx={{ minWidth: compact ? 48 : 56 }}>Priority:</Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={priority}
          onChange={(_, v: Priority | null) => { if (v) onPriorityChange(v); }}
        >
          {priorities.map((p) => (
            <ToggleButton
              key={p}
              value={p}
              selected={priority === p}
              disableRipple
              sx={{
                textTransform: 'none',
                fontWeight: priority === p ? 600 : 400,
                color: p === 'Hot' ? 'error.main' : p === 'Warm' ? 'warning.main' : 'info.main',
                '&:hover': {
                  bgcolor: p === 'Hot' ? 'error.light' : p === 'Warm' ? 'warning.light' : 'info.light',
                },
                '&.Mui-selected': {
                  bgcolor: p === 'Hot' ? 'error.light' : p === 'Warm' ? 'warning.light' : 'info.light',
                  color: 'common.white',
                },
              }}
            >
              {p}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>
    </Stack>
  );
}
