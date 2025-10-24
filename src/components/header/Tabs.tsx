import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Snapshot } from './Snapshot';
import type { SnapshotProps } from './Snapshot';

export type JobTab = 'details' | 'descriptions' | 'notes';

export type JobTabsProps = {
  snapshot: SnapshotProps;
};

export function JobTabs({ snapshot }: JobTabsProps) {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const { jobId } = useParams();
  const snapshotProps = { ...snapshot, variant: snapshot.variant ?? 'compact' };

  const current: JobTab = pathname.includes('/descriptions')
    ? 'descriptions'
    : pathname.includes('/notes')
    ? 'notes'
    : 'details';

  const handleChange = (_: React.SyntheticEvent, newValue: JobTab | number) => {
    const next = (newValue as JobTab) || 'details';
    // Navigate with an absolute route so segments don't keep stacking
    if (jobId) {
      nav(`/job/${jobId}/${next}`, { replace: true });
    } else {
      // Fallback: relative to root if jobId is not present (shouldn't happen in normal flow)
      nav(`/${next}`, { replace: true });
    }
  };

  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={2}
      sx={{ borderBottom: 1, borderColor: 'divider', mt: 1, mb: 2, flexWrap: { xs: 'wrap', md: 'nowrap' }, px: 0 }}
    >
      <Tabs
        value={current}
        onChange={handleChange}
        aria-label="Job record sections"
        variant="scrollable"
        allowScrollButtonsMobile
        sx={{ minHeight: 44, '& .MuiTab-root': { minHeight: 44, textTransform: 'none' } }}
      >
        <Tab label="Details" value="details" id="job-tab-0" aria-controls="job-tabpanel-0" />
        <Tab label="Descriptions" value="descriptions" id="job-tab-1" aria-controls="job-tabpanel-1" />
        <Tab label="Notes" value="notes" id="job-tab-2" aria-controls="job-tabpanel-2" />
      </Tabs>

      <Box sx={{ flex: 1 }} />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
        <Snapshot {...snapshotProps} />
      </Box>
    </Stack>
  );
}

export function TabPanel({
  children,
  value,
  tab,
}: React.PropsWithChildren<{ value: JobTab; tab: JobTab }>) {
  const indexMap = { details: 0, descriptions: 1, notes: 2 } as const;
  const idx = indexMap[tab];
  const active = value === tab;
  return (
    <div
      role="tabpanel"
      hidden={!active}
      id={`job-tabpanel-${idx}`}
      aria-labelledby={`job-tab-${idx}`}
      style={{ width: '100%' }}
    >
      {active && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}
