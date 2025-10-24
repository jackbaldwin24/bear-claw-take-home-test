import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import type { Job } from '../../../types';
import benefitsData from '../../../data/common-benefits.json';

const BENEFITS_OPTIONS = benefitsData as string[];

const money = (value?: number) => {
  if (value == null || Number.isNaN(value)) return '';
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
};

const parseCurrencyInput = (raw: string) => {
  const digits = raw.replace(/[^0-9]/g, '');
  if (!digits) return undefined;
  return Number(digits);
};

export function CompensationCard({
  job,
  setField,
}: {
  job: Job;
  setField: <K extends keyof Job>(key: K, value: Job[K]) => void;
}) {
  const gross = React.useMemo(() => (job.salary ? Math.round(job.salary * 0.15) : 0), [job.salary]);

  const benefits = Array.isArray(job.benefits) ? job.benefits : [];

  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none', width: '100%' }}>
      <CardHeader title="Compensation & Benefits" sx={{ borderBottom: 1, borderColor: 'divider', p: 2, '& .MuiCardHeader-title': { fontSize: '1rem' } }} />
      <CardContent sx={{ p: 2 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            sx={{ flex: 1 }}
            size="small"
            type="text"
            label="Salary (USD)"
            value={money(job.salary)}
            onChange={(e) => {
              const parsed = parseCurrencyInput(e.target.value);
              setField('salary', (parsed as any) ?? undefined);
            }}
            variant="outlined"
          />
          <TextField
            sx={{
              flex: 1,
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: 'success.main' },
                '&.Mui-disabled': {
                  backgroundColor: 'rgba(46, 125, 50, 0.05)',
                  '& fieldset': { borderColor: 'success.main' },
                  '& .MuiInputBase-input.Mui-disabled': {
                    WebkitTextFillColor: '#2e7d32',
                    fontWeight: 600,
                  },
                },
              },
            }}
            size="small"
            label="Gross Revenue (15%)"
            value={money(gross) || '$0'}
            disabled
            variant="outlined"
          />
        </Stack>
        <Box sx={{ mt: 2 }}>
          <Autocomplete
            multiple
            disableClearable
            options={BENEFITS_OPTIONS}
            value={benefits}
            onChange={(_, next) => setField('benefits', next as any)}
            renderTags={(value, getTagProps) =>
              value.map((option: string, index: number) => (
                <Chip
                  label={option}
                  {...getTagProps({ index })}
                  key={option}
                  color="primary"
                  sx={{ fontWeight: 600 }}
                />
              ))
            }
            renderInput={(params) => (
              <TextField {...params} variant="outlined" label="Benefits" placeholder="Search benefits..." />
            )}
            sx={{ minWidth: 240 }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}
