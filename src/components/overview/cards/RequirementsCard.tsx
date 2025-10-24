import * as React from 'react';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import type { Job } from '../../../types';

import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DoneIcon from '@mui/icons-material/Done';

function SkillInput({ label, value, hardSet, onChange, onToggleHard }: {
  label: string;
  value: string[];
  hardSet: Set<string>;
  onChange: (next: string[]) => void;
  onToggleHard: (name: string) => void;
}) {
  const [input, setInput] = React.useState('');
  const commit = (token: string) => {
    const t = token.trim();
    if (!t) return;
    if (value.includes(t)) return;
    onChange([...value, t]);
    setInput('');
  };
  return (
    <Stack spacing={0.5}>
      <TextField
        label={label}
        size="small"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            commit(input);
          } else if (e.key === 'Backspace' && input === '' && value.length) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={() => commit(input)}
        inputProps={{ autoComplete: 'off' }}
      />
      <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap' }}>
        {value.map((v, i) => {
          const isHard = hardSet.has(v);
          return (
            <Chip
              key={v + i}
              label={v}
              size="small"
              variant={isHard ? 'filled' : 'outlined'}
              color={isHard ? 'primary' : 'default'}
              onClick={() => onToggleHard(v)}
              onDelete={() => onChange(value.filter((_, idx) => idx !== i))}
              sx={{
                fontWeight: isHard ? 600 : 400,
                cursor: 'pointer',
              }}
            />
          );
        })}
      </Stack>
      <div style={{ fontSize: 12, color: 'var(--mui-palette-text-secondary, #6b7280)' }}>Click a skill to mark it as hard.</div>
    </Stack>
  );
}
const MemoSkillInput = React.memo(SkillInput);

function ChipInput({ label, value, onChange }: { label: string; value: string[]; onChange: (next: string[]) => void }) {
  const [input, setInput] = React.useState('');
  const commit = (token: string) => {
    const t = token.trim();
    if (!t) return;
    if (value.includes(t)) return;
    onChange([...value, t]);
    setInput('');
  };
  return (
    <Stack spacing={0.5}>
      <TextField
        label={label}
        size="small"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',' ) {
            e.preventDefault();
            commit(input);
          } else if (e.key === 'Backspace' && input === '' && value.length) {
            // quick delete last chip when input empty
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={() => commit(input)}
        inputProps={{ autoComplete: 'off' }}
      />
      <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap' }}>
        {value.map((v, i) => (
          <Chip key={v + i} label={v} size="small" variant="outlined" onDelete={() => onChange(value.filter((_, idx) => idx !== i))} />
        ))}
      </Stack>
    </Stack>
  );
}
const MemoChipInput = React.memo(ChipInput);

/**
 * Role Requirements card
 * - Industry: simple text
 * - Min Experience: validated numeric (0–50 years, whole numbers). Shows helper text on error.
 * - Certifications: chips (freeSolo)
 * - Skills: chips (freeSolo)
 */
export const RequirementsCard = React.memo(function RequirementsCard({ job, setField }: { job: Job; setField: <K extends keyof Job>(key: K, value: Job[K]) => void }) {
  const hardSet = React.useMemo(() => new Set(job.hardSkills || []), [job.hardSkills]);
  // ---- Min Experience validation ----
  const [minExpInput, setMinExpInput] = React.useState<string>(() =>
    job.minExperience === undefined || job.minExperience === null ? '' : String(job.minExperience)
  );
  const [minExpTouched, setMinExpTouched] = React.useState(false);

  const n = Number(minExpInput);
  const minExpNumber = minExpInput === '' ? undefined : (Number.isFinite(n) ? Math.trunc(n) : (NaN as any));

  const minExpError = React.useMemo(() => {
    if (!minExpTouched) return '';
    if (minExpInput === '') return '';
    if (!Number.isFinite(minExpNumber as number)) return 'Enter a whole number (years).';
    if ((minExpNumber as number) < 0) return 'Must be at least 0 years.';
    if ((minExpNumber as number) > 50) return 'Must be 50 years or less.';
    return '';
  }, [minExpTouched, minExpInput, minExpNumber]);

  const [industryInput, setIndustryInput] = React.useState<string>(job.industry || '');
  React.useEffect(() => { setIndustryInput(job.industry || ''); }, [job.industry]);

  const handleCertChange = React.useCallback((next: string[]) => setField('certifications', next as any), [setField]);
  const handleSkillsChange = React.useCallback((next: string[]) => setField('skills', next as any), [setField]);
  const handleToggleHard = React.useCallback((name: string) => {
    const cur = new Set(job.hardSkills || []);
    if (cur.has(name)) cur.delete(name); else cur.add(name);
    setField('hardSkills', Array.from(cur) as any);
  }, [job.hardSkills, setField]);

  const [editing, setEditing] = React.useState(false);
  const toggleEditing = () => setEditing((e) => !e);

  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none', width: '100%' }}>
      <CardHeader
        title="Role Requirements"
        action={
          <Tooltip title={editing ? 'Done' : 'Edit'} arrow>
            <IconButton
              size="small"
              onClick={(e) => { e.stopPropagation(); toggleEditing(); }}
              aria-label={editing ? 'Done' : 'Edit'}
              sx={{ border: 1, borderColor: 'divider' }}
            >
              {editing ? <DoneIcon fontSize="small" /> : <EditOutlinedIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        }
        sx={{ borderBottom: 1, borderColor: 'divider', p: 2, '& .MuiCardHeader-title': { fontSize: '1rem' } }}
      />
      <CardContent sx={{ p: 2 }}>
        {!editing ? (
          <Stack spacing={2} sx={{ cursor: 'text' }} onClick={toggleEditing} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleEditing(); }}>
            {/* Industry (view) */}
            <Stack spacing={0.5}>
              <span style={{ fontSize: 12, color: 'var(--mui-palette-text-secondary, #6b7280)' }}>Industry</span>
              <span style={{ fontSize: 14 }}>{industryInput || '—'}</span>
            </Stack>

            {/* Min Experience (view) */}
            <Stack spacing={0.5}>
              <span style={{ fontSize: 12, color: 'var(--mui-palette-text-secondary, #6b7280)' }}>Min Experience</span>
              <span style={{ fontSize: 14 }}>{Number.isFinite(minExpNumber as number) || minExpInput !== '' ? `${minExpInput || 0} yrs` : '—'}</span>
            </Stack>

            {/* Certifications (view) */}
            <Stack spacing={0.5}>
              <span style={{ fontSize: 12, color: 'var(--mui-palette-text-secondary, #6b7280)' }}>Certifications</span>
              <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap' }}>
                {(job.certifications || []).length ? (
                  (job.certifications || []).map((v, i) => (
                    <Chip key={v + i} label={v} size="small" variant="outlined" />
                  ))
                ) : (
                  <span style={{ fontSize: 14 }}>—</span>
                )}
              </Stack>
            </Stack>

            {/* Skills (view) */}
            <Stack spacing={0.5}>
              <span style={{ fontSize: 12, color: 'var(--mui-palette-text-secondary, #6b7280)' }}>Skills</span>
              <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap' }}>
                {(job.skills || []).length ? (
                  (job.skills || []).map((v, i) => {
                    const isHard = hardSet.has(v);
                    return (
                      <Chip
                        key={v + i}
                        label={v}
                        size="small"
                        variant={isHard ? 'filled' : 'outlined'}
                        color={isHard ? 'primary' : 'default'}
                        sx={{ fontWeight: isHard ? 600 : 400 }}
                      />
                    );
                  })
                ) : (
                  <span style={{ fontSize: 14 }}>—</span>
                )}
              </Stack>
              <div style={{ fontSize: 12, color: 'var(--mui-palette-text-secondary, #6b7280)' }}>Hard skills are filled.</div>
            </Stack>
          </Stack>
        ) : (
          <Stack spacing={2}>
            {/* Industry */}
            <TextField
              label="Industry"
              fullWidth
              size="small"
              value={industryInput}
              onChange={(e) => setIndustryInput(e.target.value)}
              onBlur={() => setField('industry', industryInput as any)}
            />

            {/* Min Experience (validated) */}
            <TextField
              label="Min Experience (years)"
              fullWidth
              size="small"
              type="number"
              inputMode="numeric"
              value={minExpInput}
              onChange={(e) => setMinExpInput(e.target.value)}
              onBlur={() => {
                setMinExpTouched(true);
                if (minExpInput === '') { setField('minExperience', undefined as any); return; }
                const valid = minExpError === '' && Number.isFinite(minExpNumber as number);
                if (valid) setField('minExperience', (minExpNumber as number) as any);
              }}
              error={Boolean(minExpError)}
              helperText={minExpError || undefined}
              inputProps={{ min: 0, max: 50, step: 1 }}
              InputProps={{ endAdornment: <InputAdornment position="end">yrs</InputAdornment> }}
            />

            {/* Certifications as chips */}
            <MemoChipInput
              label="Certifications"
              value={job.certifications || []}
              onChange={handleCertChange}
            />

            {/* Skills with hard-skill highlighting (click to toggle) */}
            <MemoSkillInput
              label="Skills"
              value={job.skills || []}
              hardSet={hardSet}
              onChange={handleSkillsChange}
              onToggleHard={handleToggleHard}
            />
          </Stack>
        )}
      </CardContent>
    </Card>
  );
});
