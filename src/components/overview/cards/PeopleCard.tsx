import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import type { Job } from '../../../types';

type EditablePersonFieldProps = {
  label: string;
  value: string;
  onChange: (next: string) => void;
};

function EditablePersonField({ label, value, onChange }: EditablePersonFieldProps) {
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(value || '');
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    setDraft(value || '');
  }, [value]);

  React.useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const commit = React.useCallback(() => {
    const next = draft.trim();
    onChange(next);
    setEditing(false);
  }, [draft, onChange]);

  if (editing) {
    return (
      <TextField
        inputRef={inputRef}
        size="small"
        fullWidth
        label={label}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') setEditing(false);
        }}
      />
    );
  }

  const hasValue = Boolean(value && value.trim());

  return (
    <Box
      onClick={() => setEditing(true)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setEditing(true); }}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        p: 1,
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        cursor: 'pointer',
        '&:hover': { backgroundColor: 'action.hover' },
        '& .editableHint': { opacity: 0.5, transition: 'opacity 0.2s ease' },
        '&:hover .editableHint': { opacity: 1 },
      }}
    >
      <PersonOutlineIcon fontSize="small" color={hasValue ? 'action' : 'disabled'} />
      <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1 }}>
          {label}
        </Typography>
        <Typography variant="body2" noWrap sx={{ fontWeight: hasValue ? 500 : 400, color: hasValue ? 'text.primary' : 'text.disabled' }}>
          {hasValue ? value : `Add ${label}`}
        </Typography>
      </Box>
      <Box sx={{ flex: 1 }} />
      <EditOutlinedIcon
        fontSize="small"
        className="editableHint"
        color={hasValue ? 'action' : 'disabled'}
        aria-hidden
      />
    </Box>
  );
}

export function PeopleCard({
  job,
  setField,
}: {
  job: Job;
  setField: <K extends keyof Job>(key: K, value: Job[K]) => void;
}) {
  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none', width: '100%' }}>
      <CardHeader title="People" sx={{ borderBottom: 1, borderColor: 'divider', p: 2, '& .MuiCardHeader-title': { fontSize: '1rem' } }} />
      <CardContent sx={{ p: 2 }}>
        <Stack spacing={1.5}>
          <EditablePersonField
            label="Owner"
            value={job.owner || ''}
            onChange={(next) => setField('owner', next as any)}
          />
          <EditablePersonField
            label="Assignee"
            value={job.assignee || ''}
            onChange={(next) => setField('assignee', next as any)}
          />
        </Stack>
      </CardContent>
    </Card>
  );
}
