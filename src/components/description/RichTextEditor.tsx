import * as React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Box from '@mui/material/Box';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Tooltip from '@mui/material/Tooltip';
import FormatBold from '@mui/icons-material/FormatBold';
import FormatItalic from '@mui/icons-material/FormatItalic';
import LooksOne from '@mui/icons-material/LooksOne';
import LooksTwo from '@mui/icons-material/LooksTwo';
import Looks3 from '@mui/icons-material/Looks3';
import FormatListBulleted from '@mui/icons-material/FormatListBulleted';
import FormatListNumbered from '@mui/icons-material/FormatListNumbered';
import LinkIcon from '@mui/icons-material/Link';
import LinkOffIcon from '@mui/icons-material/LinkOff';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';

export function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write a clear, scannable job description… (use headings, bullets, and links as needed)',
  minHeight = 180,
  maxHeight = 320,
}: {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: number;
  maxHeight?: number;
}) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        bulletList: { keepMarks: true },
        orderedList: { keepMarks: true },
      }),
      Link.configure({ openOnClick: false, autolink: true }),
      Placeholder.configure({ placeholder, includeChildren: true }),
    ],
    content: value || '',
    editorProps: {
      attributes: { 'aria-label': 'Job description editor' },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  React.useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    const next = value || '';
    if (current !== next) {
      editor.commands.setContent(next, { emitUpdate: false });
    }
  }, [value, editor]);

  if (!editor) return null;

  const setLink = () => {
    const prev = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Enter URL', prev || '') || '';
    if (url) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
    } else {
      editor.chain().focus().unsetLink().run();
    }
  };

  return (
    <Box>
      <ToggleButtonGroup
        size="small"
        sx={{
          mb: 1,
          '& .MuiToggleButton-root': {
            px: 1,
            py: 0.5,
            borderRadius: 1,
            minWidth: 34,
          },
        }}
      >
        <Tooltip title="Bold (⌘/Ctrl+B)">
          <ToggleButton
            value="bold"
            selected={editor.isActive('bold')}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <FormatBold fontSize="small" />
          </ToggleButton>
        </Tooltip>
        <Tooltip title="Italic (⌘/Ctrl+I)">
          <ToggleButton
            value="italic"
            selected={editor.isActive('italic')}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <FormatItalic fontSize="small" />
          </ToggleButton>
        </Tooltip>
        <Tooltip title="Heading 1">
          <ToggleButton
            value="h1"
            selected={editor.isActive('heading', { level: 1 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          >
            <LooksOne fontSize="small" />
          </ToggleButton>
        </Tooltip>
        <Tooltip title="Heading 2">
          <ToggleButton
            value="h2"
            selected={editor.isActive('heading', { level: 2 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          >
            <LooksTwo fontSize="small" />
          </ToggleButton>
        </Tooltip>
        <Tooltip title="Heading 3">
          <ToggleButton
            value="h3"
            selected={editor.isActive('heading', { level: 3 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          >
            <Looks3 fontSize="small" />
          </ToggleButton>
        </Tooltip>
        <Tooltip title="Bullet list">
          <ToggleButton
            value="bulletList"
            selected={editor.isActive('bulletList')}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            <FormatListBulleted fontSize="small" />
          </ToggleButton>
        </Tooltip>
        <Tooltip title="Numbered list">
          <ToggleButton
            value="orderedList"
            selected={editor.isActive('orderedList')}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            <FormatListNumbered fontSize="small" />
          </ToggleButton>
        </Tooltip>
        <Tooltip title="Add / edit link">
          <ToggleButton value="link" selected={editor.isActive('link')} onClick={() => setLink()}>
            <LinkIcon fontSize="small" />
          </ToggleButton>
        </Tooltip>
        <Tooltip title="Remove link">
          <ToggleButton value="unlink" onClick={() => editor.chain().focus().unsetLink().run()}>
            <LinkOffIcon fontSize="small" />
          </ToggleButton>
        </Tooltip>
        <Tooltip title="Clear formatting">
          <ToggleButton value="clear" onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}>
            <CleaningServicesIcon fontSize="small" />
          </ToggleButton>
        </Tooltip>
      </ToggleButtonGroup>
      <Box sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        p: 1.5,
        maxHeight,
        overflowY: 'auto',
        bgcolor: 'background.paper',
        '& .ProseMirror': {
          minHeight,
          lineHeight: 1.5,
          fontSize: 14,
          '& p': { margin: 0 },
          '& p + p': { marginTop: '0.5em' },
          '& h1, & h2, & h3': {
            margin: '0.75em 0 0.25em',
            lineHeight: 1.25,
            fontWeight: 600,
          },
          '& h1': { fontSize: 20 },
          '& h2': { fontSize: 18 },
          '& h3': { fontSize: 16 },
          '& ul, & ol': {
            margin: 0,
            paddingLeft: '1.25em',
          },
          '& li': { margin: '0.25em 0' },
          '& a': { color: 'primary.main', textDecoration: 'underline' },
        },
        '& .ProseMirror:focus': { outline: 'none' },
      }}>
        <EditorContent editor={editor} />
      </Box>
    </Box>
  );
}
