import { useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import jobSingle from '../data/job.one-location.json';
import jobMultiple from '../data/job.multiple-locations.json';

export default function Home() {
  const navigate = useNavigate();
  const jobs = [jobSingle, jobMultiple];

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>Select a Job</Typography>
      <Stack spacing={2}>
        {jobs.map((job) => (
          <Card key={job.id} sx={{ border: 1, borderColor: 'divider', boxShadow: 'none' }}>
            <CardActionArea onClick={() => navigate(`/job/${job.id}/details`)}>
              <CardContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>{job.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {job.companyId?.toUpperCase() || 'Unknown Company'} • {job.locations?.length || 0} {job.locations?.length === 1 ? 'Location' : 'Locations'}
                  </Typography>
                </Box>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Stack>
      <Divider sx={{ my: 4 }} />
      <Typography variant="body2" color="text.secondary" align="center">
        Demo: Two example jobs (single vs. multiple locations)
      </Typography>
    </Container>
  );
}