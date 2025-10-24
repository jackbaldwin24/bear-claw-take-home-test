import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import IconButton from '@mui/material/IconButton';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useNavigate, useParams } from 'react-router-dom';
import { RichTextEditor } from './RichTextEditor';

export interface DescriptionPanelProps {
  internal: string;
  published: string;
  onChange: (type: 'internal' | 'published', html: string) => void;
}

export function DescriptionPanel({ internal, published, onChange }: DescriptionPanelProps) {
  const [descTab, setDescTab] = React.useState<'internal' | 'published'>('internal');
  const navigate = useNavigate();
  const { jobId } = useParams();

  const handleGoToDescriptions = () => {
    if (jobId) navigate(`/job/${jobId}/descriptions`, { replace: true });
  };

  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none' }}>
      <CardHeader
        title={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            Descriptions
            <Tabs
              value={descTab}
              onChange={(_, v) => setDescTab(v)}
              variant="standard"
              sx={{ minHeight: 0, height: 32, ml: 2 }}
              TabIndicatorProps={{ style: { height: 2 } }}
            >
              <Tab label="Internal" value="internal" sx={{ minHeight: 0, height: 32, fontSize: 13, px: 2 }} />
              <Tab label="Published" value="published" sx={{ minHeight: 0, height: 32, fontSize: 13, px: 2 }} />
            </Tabs>
            <IconButton
              onClick={handleGoToDescriptions}
              size="small"
              sx={{ ml: 'auto' }}
              title="Open Descriptions Page"
              aria-label="Open Descriptions Page"
            >
              <OpenInNewIcon fontSize="small" />
            </IconButton>
          </Box>
        }
        sx={{ borderBottom: 1, borderColor: 'divider', p: 2, '& .MuiCardHeader-title': { fontSize: '1rem', width: '100%' } }}
      />
      <CardContent sx={{ p: 2 }}>
        {descTab === 'internal' ? (
          <Box>
            <RichTextEditor
              key="internal-editor"
              value={internal}
              onChange={(html) => onChange('internal', html)}
            />
          </Box>
        ) : (
          <Box>
            <RichTextEditor
              key="published-editor"
              value={published}
              onChange={(html) => onChange('published', html)}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
