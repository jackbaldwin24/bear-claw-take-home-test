import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditLocationAltIcon from '@mui/icons-material/EditLocationAlt';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import type { Location } from '../../../types';

interface LocationsCardProps {
  locations: Location[];
  setLocations: (locs: Location[]) => void;
  workMode?: 'Remote' | 'Hybrid' | 'On-site';
  onChangeWorkMode?: (next: 'Remote' | 'Hybrid' | 'On-site') => void;
}

function formatAddress(loc: Location) {
  const line1 = [loc.street].filter(Boolean).join(' ');
  const line2 = [loc.city, loc.state, loc.zip].filter(Boolean).join(', ').replace(', ,', ',');
  const merged = [line1, line2].filter(Boolean).join(' • ');
  return merged || 'Add address';
}

export function LocationsCard({ locations, setLocations, workMode, onChangeWorkMode }: LocationsCardProps) {
  const [expanded, setExpanded] = React.useState<number | null>(null);
  const [modeLocal, setModeLocal] = React.useState<'Remote' | 'Hybrid' | 'On-site'>('Remote');
  const mode = workMode ?? modeLocal;
  const setMode = (m: 'Remote' | 'Hybrid' | 'On-site') => {
    if (onChangeWorkMode) onChangeWorkMode(m);
    else setModeLocal(m);
  };

  const handleChange = (idx: number, field: keyof Location, value: string) => {
    const updated = locations.map((loc, i) => (i === idx ? { ...loc, [field]: value } : loc));
    setLocations(updated);
  };

  const handleAdd = () => {
    const next = [...locations, { street: '', city: '', state: '', zip: '', primary: undefined } as Location];
    setLocations(next);
    setExpanded(next.length - 1); // auto-expand the new one
  };

  const handleDelete = (idx: number) => {
    const next = locations.filter((_, i) => i !== idx);
    setLocations(next);
    setExpanded(null);
  };

  const handleDone = () => setExpanded(null);

  const handleToggleAccordion = (idx: number) => {
    setExpanded(expanded === idx ? null : idx);
  };

  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none' }}>
      <CardHeader
        title={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ fontWeight: 600 }}> {locations.length === 1 ? 'Location' : 'Locations'} </Typography>
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <ToggleButtonGroup
                exclusive
                size="small"
                value={mode}
                onChange={(_, v) => { if (v) setMode(v); }}
                sx={{ '& .MuiToggleButton-root': { px: 1, py: 0.25, textTransform: 'none' } }}
              >
                <ToggleButton value="Remote">Remote</ToggleButton>
                <ToggleButton value="Hybrid">Hybrid</ToggleButton>
                <ToggleButton value="On-site">On-site</ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>
        }
        action={
          <Button size="small" variant="text" onClick={handleAdd} startIcon={<AddIcon fontSize="small" />}>Add location</Button>
        }
        sx={{ borderBottom: 1, borderColor: 'divider', p: 2, '& .MuiCardHeader-title': { fontSize: '1rem' } }}
      />
      <CardContent sx={{ p: 2 }}>
        <Stack spacing={1.5}>
          {locations.map((loc, idx) => (
            <Accordion
              key={idx}
              expanded={expanded === idx}
              onChange={() => handleToggleAccordion(idx)}
              disableGutters
              sx={{
                border: 1,
                borderColor: 'divider',
                borderRadius: 1,
                '&:before': { display: 'none' },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ px: 1.5, py: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%' }}>
                  <EditLocationAltIcon fontSize="small" color="action" />
                  <Typography variant="body2" sx={{ flex: 1 }}>
                    {formatAddress(loc)}
                  </Typography>
                  {locations.length > 1 && (
                    <IconButton
                      size="small"
                      onClick={(e) => { e.stopPropagation(); handleDelete(idx); }}
                      aria-label="Delete location"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  )}
                </Box>
              </AccordionSummary>
              <Divider />
              <AccordionDetails sx={{ p: 1.5 }}>
                <Stack spacing={1.25}>
                  <TextField
                    label="Street"
                    size="small"
                    value={loc.street || ''}
                    onChange={(e) => handleChange(idx, 'street', e.target.value)}
                    fullWidth
                  />
                  <TextField
                    label="City"
                    size="small"
                    value={loc.city || ''}
                    onChange={(e) => handleChange(idx, 'city', e.target.value)}
                    fullWidth
                  />
                  <TextField
                    label="State"
                    size="small"
                    value={loc.state || ''}
                    onChange={(e) => handleChange(idx, 'state', e.target.value)}
                    fullWidth
                  />
                  <TextField
                    label="Zip"
                    size="small"
                    value={loc.zip || ''}
                    onChange={(e) => handleChange(idx, 'zip', e.target.value)}
                    fullWidth
                  />
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end', pt: 0.5 }}>
                    <Button size="small" variant="outlined" onClick={handleDone}>Done</Button>
                  </Box>
                </Stack>
              </AccordionDetails>
            </Accordion>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
