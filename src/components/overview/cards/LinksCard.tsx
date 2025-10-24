import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import LinkIcon from '@mui/icons-material/Link';
import DeleteIcon from '@mui/icons-material/Delete';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

interface LinksCardProps {
  links: string[];
  setLinks: (links: string[]) => void;
}

export function LinksCard({ links, setLinks }: LinksCardProps) {
  const [linkInput, setLinkInput] = React.useState('');

  const addLink = React.useCallback(() => {
    const raw = linkInput.trim();
    if (!raw) return;
    const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const next = [...links, url];
    setLinks(next);
    setLinkInput('');
  }, [linkInput, links, setLinks]);

  const removeLink = React.useCallback((idx: number) => {
    const next = links.filter((_, i) => i !== idx);
    setLinks(next);
  }, [links, setLinks]);

  const linksTitle = `External ${links.length === 1 ? 'Link' : 'Links'}`;

  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none', width: '100%' }}>
      <CardHeader
        title={linksTitle}
        sx={{ borderBottom: 1, borderColor: 'divider', p: 2, '& .MuiCardHeader-title': { fontSize: '1rem' } }}
      />
      <CardContent sx={{ p: 2 }}>
        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              size="small"
              label="Add link"
              value={linkInput}
              onChange={(e) => setLinkInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addLink(); } }}
              InputProps={{ startAdornment: <LinkIcon fontSize="small" /> as any }}
            />
            <Button variant="contained" size="small" onClick={addLink} disabled={!linkInput.trim()}>
              Add
            </Button>
          </Stack>

          {links.length > 0 && (
            <List dense sx={{ pt: 0 }}>
              {links.map((href, idx) => (
                <ListItem
                  key={href + idx}
                  secondaryAction={
                    <IconButton edge="end" aria-label="delete" onClick={() => removeLink(idx)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  }
                  sx={{ pl: 0 }}
                >
                  <ListItemText
                    primary={<a href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>{href}</a>}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
