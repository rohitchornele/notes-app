export interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  tag: string;
  tagColor: string
}

export interface Theme {
  bg: string;
  surface: string;
  surfaceAlt?: string;
  border: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  inputBg: string;
  shadow?: string;
  headerOverlay?: string;
  toolbarBg?: string;
  toolbarBorder?: string;
  placeholder?: string;
}

export interface NoteEditorScreenProps {
	note?: Note;
	onBack?: () => void;
}

