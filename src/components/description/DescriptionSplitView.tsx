import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { RichTextEditor } from './RichTextEditor';

export interface DescriptionSplitViewProps {
  internal: string;
  published: string;
  onChange: (type: 'internal' | 'published', html: string) => void;
}

export function DescriptionSplitView({ internal, published, onChange }: DescriptionSplitViewProps) {
  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none' }}>
      <CardContent>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ fontWeight: 600, mb: 1 }}>Internal</Box>
            <RichTextEditor
              value={internal}
              onChange={(html) => onChange('internal', html)}
              minHeight={360}
              maxHeight={600}
            />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ fontWeight: 600, mb: 1 }}>Published</Box>
            <RichTextEditor
              value={published}
              onChange={(html) => onChange('published', html)}
              minHeight={360}
              maxHeight={600}
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
