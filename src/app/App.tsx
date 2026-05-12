// import React, { useState } from 'react';
// import { View, StyleSheet } from 'react-native';
// import NotesListScreen from './screens/NotesListScreen';
// import NoteEditorScreen from './screens/NoteEditorScreen';

// export default function App() {
//   // Simple in-memory navigation — no navigation library needed
//   const [screen, setScreen] = useState('list'); // 'list' | 'editor'
//   const [selectedNote, setSelectedNote] = useState(null);

//   const openNote = (note) => {
//     setSelectedNote(note);
//     setScreen('editor');
//   };

//   const goBack = () => {
//     setScreen('list');
//     setSelectedNote(null);
//   };

//   return (
//     <View style={styles.root}>
//       {screen === 'list' ? (
//         <NotesListScreen onOpenNote={openNote} />
//       ) : (
//         <NoteEditorScreen note={selectedNote} onBack={goBack} />
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   root: {
//     flex: 1,
//   },
// });




import {Note} from '@/types/Types';
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import NotesListScreen from './screens/NotesListScreen';
import NoteEditorScreen from './screens/NoteEditorScreen';

type Screen = 'list' | 'editor';

export default function App(): React.ReactElement {
  const [screen, setScreen] = useState<Screen>('list');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const openNote = (note: Note | null): void => {
    setSelectedNote(note);
    setScreen('editor');
  };

  const goBack = (): void => {
    setScreen('list');
    setSelectedNote(null);
  };

  return (
    <View style={styles.root}>
      {screen === 'list' ? (
        <NotesListScreen onOpenNote={openNote} />
      ) : (
        <NoteEditorScreen note={selectedNote} onBack={goBack} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});