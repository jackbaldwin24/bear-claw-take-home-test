import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import type { Job } from '../../../types';

const formatDisplayDate = (value?: string | null) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: '2-digit', day: '2-digit' });
};

const toInputDate = (value?: string | null) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
};

export function DatesCard({
  job,
  setField,
}: {
  job: Job;
  setField: <K extends keyof Job>(key: K, value: Job[K]) => void;
}) {
  const createdAt = formatDisplayDate(job.dateCreated);
  const updatedAt = formatDisplayDate(job.dateModified);
  const kickoffDate = toInputDate(job.kickoffDate);

  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none', width: '100%' }}>
      <CardHeader title="Important Dates" sx={{ borderBottom: 1, borderColor: 'divider', p: 2, '& .MuiCardHeader-title': { fontSize: '1rem' } }} />
      <CardContent sx={{ p: 2 }}>
        <Stack spacing={2}>
          <TextField
            fullWidth
            size="small"
            type="date"
            label="Kickoff Date"
            InputLabelProps={{ shrink: true }}
            value={kickoffDate}
            onChange={(e) => setField('kickoffDate', e.target.value as any)}
          />
          <TextField
            fullWidth
            size="small"
            label="Created Date"
            value={createdAt}
            InputProps={{ readOnly: true }}
            sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'action.hover' } }}
          />
          <TextField
            fullWidth
            size="small"
            label="Last Updated"
            value={updatedAt}
            InputProps={{ readOnly: true }}
            sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'action.hover' } }}
          />
        </Stack>
      </CardContent>
    </Card>
  );
}
