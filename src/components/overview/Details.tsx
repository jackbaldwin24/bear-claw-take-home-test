import { useCallback } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import type { Job, Location } from '../../types';
import { CompanyContactCard } from './cards/CompanyContactCard';
import { PeopleCard } from './cards/PeopleCard';
import { RequirementsCard } from './cards/RequirementsCard';
import { CompensationCard } from './cards/CompensationCard';
import { DescriptionPanel } from '../description/DescriptionPanel';
import { LocationsCard } from './cards/LocationsCard';
import { LinksCard } from './cards/LinksCard';
import { DatesCard } from './cards/DatesCard';

export function Details({
  job,
  setField,
}: {
  job: Job;
  setField: <K extends keyof Job>(key: K, value: Job[K]) => void;
}) {
  const selectedCompanyId = job.companyId || '';
  const selectedContactId = job.contactId || '';

  const handleCompanyChange = useCallback((id: string, name: string) => {
    setField('companyId', id as any);
    setField('company', name as any);
  }, [setField]);

  const handleContactChange = useCallback((id: string, name: string) => {
    setField('contactId', id as any);
    setField('contact', name as any);
  }, [setField]);

  const handleLocationsChange = useCallback((locs: Location[]) => {
    setField('locations', locs as any);
  }, [setField]);

  const handleDescriptionsChange = useCallback((type: 'internal' | 'published', html: string) => {
    setField('descriptions', { ...job.descriptions, [type]: html } as any);
  }, [job.descriptions, setField]);

  const links = Array.isArray(job.externalLinks) ? job.externalLinks : [];
  const locations = Array.isArray(job.locations) ? job.locations : [];

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 3 }}>
      <Stack spacing={3}>
        <CompanyContactCard
          companyId={selectedCompanyId}
          contactId={selectedContactId}
          onCompanyChange={handleCompanyChange}
          onContactChange={handleContactChange}
        />
        <PeopleCard job={job} setField={setField} />
        <RequirementsCard job={job} setField={setField} />
      </Stack>

      <Stack spacing={3}>
        <CompensationCard job={job} setField={setField} />
        <DescriptionPanel
          internal={job.descriptions?.internal || ''}
          published={job.descriptions?.published || ''}
          onChange={handleDescriptionsChange}
        />
      </Stack>

      <Stack spacing={3}>
        <LocationsCard
          locations={locations as Location[]}
          setLocations={handleLocationsChange}
          workMode={job.workMode}
          onChangeWorkMode={(mode) => setField('workMode', mode as any)}
        />
        <LinksCard
          links={links}
          setLinks={(next) => setField('externalLinks', next as any)}
        />
        <DatesCard job={job} setField={setField} />
      </Stack>
    </Box>
  );
}
