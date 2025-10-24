import { useEffect, useState } from "react";
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import EmailIcon from '@mui/icons-material/Email';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import type { Job, Note } from "../types";
import { Header } from "../components/header/Header";
import { Details } from "../components/overview/Details";
import { DescriptionSplitView } from "../components/description/DescriptionSplitView";
import jobSingle from '../data/job.one-location.json';
import jobMulti from '../data/job.multiple-locations.json';
import Notes from '../components/notes/Notes';

type DialogMode = 'Add Note' | 'Add To Workflow' | 'Sent Email';

const jobOne = jobSingle as Job;
const jobTwo = jobMulti as Job;

const JOBS: Record<string, Job> = {
  [jobOne.id]: jobOne,
  [jobTwo.id]: jobTwo,
};

const DEFAULT_NOTES: Note[] = [
  {
    text: 'Kickoff scheduled; hiring manager prefers demo-heavy interview. Align questions to front-end architecture decisions.',
    owner: 'Jane Recruiter',
    date: '2025-01-16',
  },
  {
    text: 'Candidate short-list ready (4). Two in EST, one CST, one PST. Target interview week of Feb 3.',
    owner: 'John Sourcer',
    date: '2025-01-18',
  },
];

const DIALOG_PLACEHOLDERS: Record<DialogMode, string> = {
  'Add Note': 'Type a quick internal note…',
  'Add To Workflow': 'Note to attach with workflow action…',
  'Sent Email': 'Note for email context…',
};

const ACTIONS: { label: DialogMode; Icon: typeof NoteAddIcon }[] = [
  { label: 'Add Note', Icon: NoteAddIcon },
  { label: 'Add To Workflow', Icon: AccountTreeIcon },
  { label: 'Sent Email', Icon: EmailIcon },
];

const getJobById = (id?: string) => (id && JOBS[id]) || jobOne;
const getSeedNotes = (job: Job) => (job.notes?.length ? job.notes : DEFAULT_NOTES);

export default function JobPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState<Job>(() => getJobById(jobId));
  const [notes, setNotes] = useState<Note[]>(() => getSeedNotes(getJobById(jobId)));
  const [addOpen, setAddOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [actionsAnchor, setActionsAnchor] = useState<null | HTMLElement>(null);
  const [dialogMode, setDialogMode] = useState<DialogMode>('Add Note');
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);

  useEffect(() => {
    if (jobId && !JOBS[jobId]) {
      navigate('/');
      return;
    }
    const nextJob = getJobById(jobId);
    setJob(nextJob);
    setNotes(getSeedNotes(nextJob));
  }, [jobId, navigate]);

  const actionsOpen = Boolean(actionsAnchor);

  const setField = <K extends keyof Job>(key: K, value: Job[K]) => {
    setJob((prev) => ({ ...prev, [key]: value }));
  };

  const openDialog = (mode: DialogMode) => {
    setDialogMode(mode);
    setAddOpen(true);
    setActionsAnchor(null);
  };

  const closeDialog = () => {
    setAddOpen(false);
    setNoteText('');
  };

  const handleSaveNote = () => {
    const text = noteText.trim();
    if (!text) return;
    setNotes((prev) => [
      {
        text,
        owner: job.owner || 'Recruiter',
        date: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    closeDialog();
  };

  const handleDescriptionChange = (type: 'internal' | 'published', html: string) => {
    setField('descriptions', {
      ...job.descriptions,
      [type]: html,
    });
  };

  const snapshot = {
    statusAccepting: job.statusAccepting,
    open: job.open,
    published: job.published === 1,
    priority: job.priority,
    onToggleStatus: () => setField('statusAccepting', !job.statusAccepting),
    onToggleOpen: () => setField('open', job.open === 1 ? 0 : 1),
    onTogglePublished: () => setField('published', job.published === 1 ? 0 : 1),
    onPriorityChange: (p: Job['priority']) => setField('priority', p),
    variant: 'compact' as const,
  };

  return (
    <div className="page">
      <div className="container">
        <Header
          id={job.id}
          title={job.title}
          milestone={job.milestone}
          highlight={job.highlight}
          onTitleChange={(value) => setField('title', value)}
          onMilestoneChange={(milestone) => setField('milestone', milestone)}
          onHighlightChange={(color) => setField('highlight', color)}
          onSave={() => navigate('/')}
          onCancel={() => setConfirmCancelOpen(true)}
          onActions={(e) => setActionsAnchor(e.currentTarget)}
          snapshot={snapshot}
        />

        <Menu
          anchorEl={actionsAnchor}
          open={actionsOpen}
          onClose={() => setActionsAnchor(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          {ACTIONS.map(({ label, Icon }) => (
            <MenuItem key={label} onClick={() => openDialog(label)}>
              <ListItemIcon>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={label} />
            </MenuItem>
          ))}
        </Menu>

        <div className="job-layout">
          <Routes>
            <Route index element={<Navigate to="details" replace />} />
            <Route path="details" element={<Details job={job} setField={setField} />} />
            <Route
              path="descriptions"
              element={
                <DescriptionSplitView
                  internal={job.descriptions.internal}
                  published={job.descriptions.published}
                  onChange={handleDescriptionChange}
                />
              }
            />
            <Route path="notes" element={<Notes notes={notes} />} />
          </Routes>
        </div>

        <Dialog open={addOpen} onClose={closeDialog} fullWidth maxWidth="sm">
          <DialogTitle>{dialogMode}</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              fullWidth
              multiline
              minRows={3}
              placeholder={DIALOG_PLACEHOLDERS[dialogMode]}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              sx={{ mt: 1 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={closeDialog}>Cancel</Button>
            <Button variant="contained" onClick={handleSaveNote}>
              Save
            </Button>
          </DialogActions>
        </Dialog>

        <Dialog open={confirmCancelOpen} onClose={() => setConfirmCancelOpen(false)}>
          <DialogTitle>Discard changes?</DialogTitle>
          <DialogContent>
            Any edits you made will be lost. Are you sure you want to cancel?
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirmCancelOpen(false)}>Stay</Button>
            <Button
              color="error"
              variant="contained"
              onClick={() => {
                setConfirmCancelOpen(false);
                navigate('/');
              }}
            >
              Discard
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
}
