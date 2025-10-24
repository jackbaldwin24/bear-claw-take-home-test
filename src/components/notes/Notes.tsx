import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export interface NotesProps {
  /** Optional: override the default hardcoded notes */
  notes?: { text: string; owner: string; date: string }[];
}

function formatDate(d: string) {
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return d;
  return dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
}

/**
 * Read-only Notes panel
 * - Shows hardcoded notes (or provided via props)
 * - Hover each note to see who added it and when
 */
export default function Notes({ notes = [] }: NotesProps) {
  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none', width: '100%' }}>
      <CardContent sx={{ p: 0 }}>
        <List disablePadding>
          {notes.length === 0 && (
            <ListItem alignItems="center" sx={{ px: 2, py: 2 }}>
              <ListItemText
                primary={<Typography variant="body2" color="text.secondary">No notes yet.</Typography>}
              />
            </ListItem>
          )}
          {notes.map((n, i) => (
            <React.Fragment key={`${n.owner}-${i}`}>
              <Tooltip title={`Added by ${n.owner} on ${formatDate(n.date)}`}> 
                <ListItem alignItems="flex-start" sx={{ px: 2, py: 1.5 }}>
                  <ListItemText
                    primary={
                      <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                        {n.text}
                      </Typography>
                    }
                    secondary={
                      <Box sx={{ mt: 0.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                          {formatDate(n.date)}
                        </Typography>
                        <Chip size="small" label={n.owner} variant="outlined" />
                      </Box>
                    }
                  />
                </ListItem>
              </Tooltip>
              {i < notes.length - 1 && <Divider component="li" />}
            </React.Fragment>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}