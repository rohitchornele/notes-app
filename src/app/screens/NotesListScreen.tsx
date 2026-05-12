// import React, { useMemo, useState } from "react";

// import {
//   View,
//   Text,
//   FlatList,
//   TextInput,
//   StyleSheet,
//   Switch,
//   useColorScheme,
//   useWindowDimensions,
// } from "react-native";

// import NoteCard from "../../components/NoteCard";

// import NOTES from "../../constants/notes";

// import  Note  from "../../types/note";

// const NotesListScreen: React.FC = () => {
//   const systemTheme = useColorScheme();

//   const [isDark, setIsDark] = useState(
//     systemTheme === "dark"
//   );

//   const [searchText, setSearchText] =
//     useState<string>("");

//   const { width } = useWindowDimensions();

//   const isTablet = width > 700;

//   const filteredNotes = useMemo(() => {
//     return NOTES.filter((note) =>
//       note.title
//         .toLowerCase()
//         .includes(searchText.toLowerCase())
//     );
//   }, [searchText]);

//   return (
//     <View
//       style={[
//         styles.container,

//         {
//           backgroundColor: isDark
//             ? "#121212"
//             : "#F5F5F5",
//         },
//       ]}
//     >
//       {/* HEADER */}

//       <View style={styles.header}>
//         <View>
//           <Text
//             style={[
//               styles.heading,

//               {
//                 color: isDark
//                   ? "#FFFFFF"
//                   : "#111111",
//               },
//             ]}
//           >
//             My Notes
//           </Text>

//           <Text
//             style={[
//               styles.subHeading,

//               {
//                 color: isDark
//                   ? "#A1A1AA"
//                   : "#6B7280",
//               },
//             ]}
//           >
//             Organize your thoughts
//           </Text>
//         </View>

//         <View style={styles.themeContainer}>
//           <Text
//             style={{
//               color: isDark
//                 ? "#FFFFFF"
//                 : "#111111",
//               marginRight: 8,
//             }}
//           >
//             {isDark
//               ? "Dark"
//               : "Light"}
//           </Text>

//           <Switch
//             value={isDark}
//             onValueChange={setIsDark}
//           />
//         </View>
//       </View>

//       {/* SEARCH */}

//       <TextInput
//         placeholder="Search notes..."
//         placeholderTextColor={
//           isDark
//             ? "#8E8E93"
//             : "#8A8A8E"
//         }
//         value={searchText}
//         onChangeText={setSearchText}
//         style={[
//           styles.searchInput,

//           {
//             backgroundColor: isDark
//               ? "#1E1E1E"
//               : "#FFFFFF",

//             color: isDark
//               ? "#FFFFFF"
//               : "#111111",
//           },
//         ]}
//       />

//       {/* NOTES LIST */}

//       <FlatList
//         data={filteredNotes}
//         keyExtractor={(item: Note) =>
//           item.id
//         }
//         numColumns={isTablet ? 2 : 1}
//         columnWrapperStyle={
//           isTablet
//             ? styles.columnWrapper
//             : undefined
//         }
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={
//           styles.listContent
//         }
//         renderItem={({ item }) => (
//           <View style={{ flex: 1 }}>
//             <NoteCard
//               note={item}
//               isDark={isDark}
//             />
//           </View>
//         )}
//       />
//     </View>
//   );
// };

// export default NotesListScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingTop: 24,
//     paddingHorizontal: 20,
//     paddingBottom: 32,
//   },

//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 28,
//   },

//   heading: {
//     fontSize: 32,
//     fontWeight: "800",
//   },

//   subHeading: {
//     marginTop: 6,
//     fontSize: 14,
//   },

//   themeContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },

//   searchInput: {
//     height: 56,
//     borderRadius: 16,
//     paddingHorizontal: 18,
//     fontSize: 16,
//     marginBottom: 24,
//   },

//   listContent: {
//     paddingBottom: 40,
//   },

//   columnWrapper: {
//     gap: 16,
//   },
// });




import { Note, Theme } from '@/types/Types';
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  Switch,
  StatusBar,
  StyleSheet,
  useColorScheme,
  useWindowDimensions,
  ListRenderItemInfo,
  ViewStyle,
  TextStyle,
} from 'react-native';


// ─── Sample Data ────────────────────────────────────────────────────────────
const SAMPLE_NOTES: Note[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content:"Woke up early today and watched the sunrise from the balcony. There's something quietly powerful about witnessing the world shift from dark to light…",
    date: 'Today, 7:14 AM',
    tag: 'Journal',
    tagColor: '#F59E0B',
  },
  {
    id: '2',
    title: 'React Native Study Notes',
    content:
      'KeyboardAvoidingView is critical for forms. Use behavior="padding" on iOS and "height" on Android. Always test on both platforms before…',
    date: 'Today, 10:30 AM',
    tag: 'Dev',
    tagColor: '#6366F1',
  },
  {
    id: '3',
    title: 'Grocery List',
    content:
      'Almond milk, sourdough bread, cherry tomatoes, aged cheddar, sparkling water, dark chocolate 85%, greek yogurt, fresh basil…',
    date: 'Yesterday, 3:45 PM',
    tag: 'Personal',
    tagColor: '#10B981',
  },
  {
    id: '4',
    title: 'Book: The Midnight Library',
    content:
      "Each life Nora experiences teaches her something about the lives she didn't live. The key idea: regret is a prison, but it's one we build ourselves…",
    date: 'Mon, 8:20 PM',
    tag: 'Reading',
    tagColor: '#EC4899',
  },
  {
    id: '5',
    title: 'App UI Ideas',
    content:
      'Frosted glass cards, editorial typography, micro-animations on press, soft haptics on save. Consider a monochrome palette with a single accent…',
    date: 'Sun, 2:10 PM',
    tag: 'Design',
    tagColor: '#EF4444',
  },
  {
    id: '6',
    title: 'Travel Plans – Coorg',
    content:
      'Misty hills, coffee estates, Abbey Falls trek. Book homestay near Madikeri. Pack a rain jacket — it drizzles even in October out there…',
    date: 'Sat, 11:55 AM',
    tag: 'Travel',
    tagColor: '#14B8A6',
  },
  {
    id: '7',
    title: 'Meditation Log',
    content:
      "15-minute body scan before sleep. Mind kept drifting to the project deadline. Noticed it. Returned. That's the practice. Progress is noticing…",
    date: 'Fri, 10:05 PM',
    tag: 'Wellness',
    tagColor: '#8B5CF6',
  },
];

// ─── Theme Tokens ────────────────────────────────────────────────────────────
const LIGHT: Theme = {
  bg: '#F8F7F4',
  surface: '#FFFFFF',
  surfaceAlt: '#F1EFEA',
  border: '#E8E4DC',
  text: '#1A1814',
  textSecondary: '#6B6560',
  textMuted: '#A09A93',
  accent: '#2D2926',
  inputBg: '#EEEAE3',
  shadow: '#00000012',
};

const DARK: Theme = {
  bg: '#141210',
  surface: '#1E1C19',
  surfaceAlt: '#252320',
  border: '#2E2B27',
  text: '#F2EFE8',
  textSecondary: '#9E998F',
  textMuted: '#5E5A53',
  accent: '#E8C87A',
  inputBg: '#1A1814',
  shadow: '#00000040',
};

// ─── Props ───────────────────────────────────────────────────────────────────
interface Props {
  onOpenNote?: (note: Note | null) => void;
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function NotesListScreen({ onOpenNote }: Props): React.ReactElement {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState<boolean>(systemScheme === 'dark');
  const [search, setSearch] = useState<string>('');
  const { width } = useWindowDimensions();

  const theme: Theme = isDark ? DARK : LIGHT;
  const isTablet: boolean = width >= 768;
  const numColumns: number = isTablet ? 2 : 1;

  const filtered: Note[] = useMemo(
    () =>
      SAMPLE_NOTES.filter(
        (n) =>
          n.title.toLowerCase().includes(search.toLowerCase()) ||
          n.content.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );

  // Responsive style overrides
  const responsiveStyles = StyleSheet.create({
    container: { paddingHorizontal: isTablet ? 32 : 20 },
    card: { width: isTablet ? (width - 80) / 2 : '100%' },
    titleFont: { fontSize: isTablet ? 34 : 28 },
  });

  const base = makeStyles(theme);

  const containerStyle : ViewStyle = StyleSheet.compose(base.container, responsiveStyles.container) as ViewStyle;
  const titleStyle : TextStyle = StyleSheet.compose(base.headerTitle, responsiveStyles.titleFont) as TextStyle;
  const cardStyle : ViewStyle = StyleSheet.compose(base.card, responsiveStyles.card) as ViewStyle;

  const renderNote = ({ item }: ListRenderItemInfo<Note>): React.ReactElement => (
    <Pressable style={({ pressed }) =>
        StyleSheet.flatten([cardStyle, pressed && base.cardPressed])
      }
      onPress={() => onOpenNote?.(item)}
    >
      <View style={base.cardHeader}>
        <View style={[base.tagPill, { backgroundColor: item.tagColor + '22' }]}>
          <Text style={[base.tagText, { color: item.tagColor }]}>{item.tag}</Text>
        </View>
        <Text style={base.cardDate}>{item.date}</Text>
      </View>
      <Text style={base.cardTitle} numberOfLines={1}>
        {item.title}
      </Text>
      <Text style={base.cardContent} numberOfLines={2}>
        {item.content}
      </Text>
      <View style={base.cardFooter}>
        <View style={[base.dot, { backgroundColor: item.tagColor }]} />
        <Text style={base.readMore}>Tap to read</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={[base.screen, { backgroundColor: theme.bg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.bg}
      />

      {/* ── Fixed Header ── */}
      <View style={containerStyle}>
        <View style={base.topBar}>
          <View>
            <Text style={base.greeting}>Good morning ✦</Text>
            <Text style={titleStyle}>My Notes</Text>
          </View>
          <View style={base.themeToggle}>
            <Text style={base.themeIcon}>{isDark ? '🌙' : '☀️'}</Text>
            <Switch
              value={isDark}
              onValueChange={setIsDark}
              trackColor={{ false: '#D4CFC6', true: '#3D3A35' }}
              thumbColor={isDark ? theme.accent : '#FFFFFF'}
              ios_backgroundColor="#D4CFC6"
            />
          </View>
        </View>

        {/* ── Search ── */}
        <View style={base.searchWrap}>
          <Text style={base.searchIcon}>⌕</Text>
          <TextInput
            style={base.searchInput}
            placeholder="Search notes…"
            placeholderTextColor={theme.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Text style={base.clearBtn}>✕</Text>
            </Pressable>
          )}
        </View>

        {/* ── Count ── */}
        <Text style={base.countLabel}>
          {filtered.length} {filtered.length === 1 ? 'note' : 'notes'}
        </Text>
      </View>

      {/* ── List ── */}
      <FlatList<Note>
        data={filtered}
        keyExtractor={(item: Note) => item.id}
        renderItem={renderNote}
        numColumns={numColumns}
        key={numColumns}
        contentContainerStyle={[
          base.listContent,
          isTablet && base.listGrid,
          { paddingHorizontal: isTablet ? 32 : 20 },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={base.emptyWrap}>
            <Text style={base.emptyIcon}>📭</Text>
            <Text style={base.emptyText}>No notes found</Text>
            <Text style={base.emptySubText}>Try a different search term</Text>
          </View>
        }
      />

      {/* ── FAB ── */}
      <Pressable
        style={({ pressed }) =>
          StyleSheet.flatten([base.fab, pressed && base.fabPressed])
        }
        onPress={() => onOpenNote?.(null)}
      >
        <Text style={base.fabIcon}>+</Text>
      </Pressable>
    </View>
  );
}

// ─── Styles Factory ──────────────────────────────────────────────────────────
function makeStyles(t: Theme) {
  return StyleSheet.create({
    screen: {
      flex: 1,
    },
    container: {
      paddingTop: 56,
      paddingBottom: 8,
    },

    // Header
    topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 20,
    },
    greeting: {
      fontSize: 13,
      letterSpacing: 0.8,
      textTransform: 'uppercase',
      color: t.textMuted,
      marginBottom: 4,
      fontWeight: '500',
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: '800',
      color: t.text,
      letterSpacing: -0.5,
    },
    themeToggle: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginTop: 4,
    },
    themeIcon: {
      fontSize: 18,
    },

    // Search
    searchWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: t.inputBg,
      borderRadius: 14,
      paddingHorizontal: 14,
      paddingVertical: 11,
      borderWidth: 1,
      borderColor: t.border,
      marginBottom: 16,
      gap: 8,
    },
    searchIcon: {
      fontSize: 20,
      color: t.textMuted,
      marginTop: -2,
    },
    searchInput: {
      flex: 1,
      fontSize: 15,
      color: t.text,
      padding: 0,
    },
    clearBtn: {
      fontSize: 13,
      color: t.textMuted,
      padding: 2,
    },

    countLabel: {
      fontSize: 12,
      color: t.textMuted,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
      fontWeight: '600',
      marginBottom: 4,
    },

    // List
    listContent: {
      paddingTop: 12,
      paddingBottom: 100,
      gap: 12,
    },
    listGrid: {
      gap: 16,
    },

    // Card
    card: {
      backgroundColor: t.surface,
      borderRadius: 18,
      padding: 18,
      borderWidth: 1,
      borderColor: t.border,
      shadowColor: t.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 3,
    },
    cardPressed: {
      opacity: 0.85,
      transform: [{ scale: 0.985 }],
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
    },
    tagPill: {
      borderRadius: 100,
      paddingHorizontal: 10,
      paddingVertical: 3,
    },
    tagText: {
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 0.4,
      textTransform: 'uppercase',
    },
    cardDate: {
      fontSize: 11,
      color: t.textMuted,
      fontWeight: '500',
    },
    cardTitle: {
      fontSize: 17,
      fontWeight: '700',
      color: t.text,
      marginBottom: 6,
      letterSpacing: -0.2,
    },
    cardContent: {
      fontSize: 14,
      color: t.textSecondary,
      lineHeight: 20,
    },
    cardFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 14,
      gap: 6,
    },
    dot: {
      width: 6,
      height: 6,
      borderRadius: 3,
    },
    readMore: {
      fontSize: 12,
      color: t.textMuted,
      fontWeight: '500',
    },

    // Empty state
    emptyWrap: {
      alignItems: 'center',
      paddingTop: 60,
      gap: 8,
    },
    emptyIcon: {
      fontSize: 48,
      marginBottom: 8,
    },
    emptyText: {
      fontSize: 18,
      fontWeight: '700',
      color: t.text,
    },
    emptySubText: {
      fontSize: 14,
      color: t.textMuted,
    },

    // FAB
    fab: {
      position: 'absolute',
      bottom: 32,
      right: 24,
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: t.accent,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 12,
      elevation: 8,
    },
    fabPressed: {
      opacity: 0.8,
      transform: [{ scale: 0.93 }],
    },
    fabIcon: {
      fontSize: 32,
      color: '#FFFFFF',
      lineHeight: 36,
      fontWeight: '300',
    },
  });
}