// import React, { useState } from "react";

// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   Pressable,
//   ImageBackground,
//   useColorScheme,
//   useWindowDimensions,
// } from "react-native";

// const NoteEditorScreen: React.FC = () => {
//   const theme = useColorScheme();

//   const isDark = theme === "dark";

//   const { width } =
//     useWindowDimensions();

//   const isTablet: boolean =
//     width > 700;

//   const [title, setTitle] =
//     useState<string>("");

//   const [content, setContent] =
//     useState<string>("");

//   return (
//     <KeyboardAvoidingView
//       behavior={
//         Platform.OS === "ios"
//           ? "padding"
//           : "height"
//       }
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

//       <ImageBackground
//         source={require("../../assets/notes-bg.png")}
//         style={styles.header}
//         imageStyle={styles.headerImage}
//       >
//         <Pressable
//           style={({ pressed }) => [
//             styles.backButton,

//             pressed &&
//               styles.buttonPressed,
//           ]}
//         >
//           <Text style={styles.buttonText}>
//             Back
//           </Text>
//         </Pressable>

//         <Pressable
//           style={({ pressed }) => [
//             styles.saveButton,

//             pressed &&
//               styles.buttonPressed,
//           ]}
//         >
//           <Text style={styles.buttonText}>
//             Save
//           </Text>
//         </Pressable>
//       </ImageBackground>

//       {/* EDITOR */}

//       <View
//         style={[
//           styles.editorContainer,

//           isTablet &&
//             styles.editorTablet,
//         ]}
//       >
//         <TextInput
//           placeholder="Note Title"
//           placeholderTextColor={
//             isDark
//               ? "#9CA3AF"
//               : "#6B7280"
//           }
//           value={title}
//           onChangeText={setTitle}
//           style={[
//             styles.titleInput,

//             {
//               backgroundColor: isDark
//                 ? "#1E1E1E"
//                 : "#FFFFFF",

//               color: isDark
//                 ? "#FFFFFF"
//                 : "#111111",
//             },
//           ]}
//         />

//         <TextInput
//           multiline
//           value={content}
//           onChangeText={setContent}
//           placeholder="Write your note here..."
//           placeholderTextColor={
//             isDark
//               ? "#9CA3AF"
//               : "#6B7280"
//           }
//           textAlignVertical="top"
//           style={[
//             styles.contentInput,

//             {
//               backgroundColor: isDark
//                 ? "#1E1E1E"
//                 : "#FFFFFF",

//               color: isDark
//                 ? "#FFFFFF"
//                 : "#111111",
//             },
//           ]}
//         />
//       </View>
//     </KeyboardAvoidingView>
//   );
// };

// export default NoteEditorScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     marginTop: 24,
//     paddingBottom: 50,
//   },

//   header: {
//     height: 220,
//     paddingHorizontal: 20,
//     paddingTop: 60,

//     flexDirection: "row",
//     justifyContent:
//       "space-between",
//   },

//   headerImage: {
//     borderBottomLeftRadius: 28,
//     borderBottomRightRadius: 28,
//   },

//   backButton: {
//     backgroundColor:
//       "rgba(0,0,0,0.45)",

//     paddingHorizontal: 20,
//     paddingVertical: 12,

//     borderRadius: 14,
//     height: 48,
//     justifyContent: "center",
//   },

//   saveButton: {
//     backgroundColor: "#4F46E5",

//     paddingHorizontal: 20,
//     paddingVertical: 12,

//     borderRadius: 14,
//     height: 48,
//     justifyContent: "center",
//   },

//   buttonPressed: {
//     opacity: 0.8,
//   },

//   buttonText: {
//     color: "#FFFFFF",
//     fontWeight: "700",
//     fontSize: 15,
//   },

//   editorContainer: {
//     padding: 20,
//   },

//   editorTablet: {
//     paddingHorizontal: 80,
//   },

//   titleInput: {
//     height: 62,
//     borderRadius: 18,
//     paddingHorizontal: 18,

//     fontSize: 22,
//     fontWeight: "700",

//     marginBottom: 20,
//   },

//   contentInput: {
//     minHeight: 320,

//     borderRadius: 20,

//     paddingHorizontal: 18,
//     paddingVertical: 18,

//     fontSize: 16,
//     lineHeight: 28,
//   },
// });

import { NoteEditorScreenProps, Theme } from "@/types/Types";
import React, { useState } from "react";
import {
	View,
	Text,
	TextInput,
	Pressable,
	ScrollView,
	KeyboardAvoidingView,
	ImageBackground,
	Platform,
	StyleSheet,
	useColorScheme,
	useWindowDimensions,
	Alert,
	StatusBar,
} from "react-native";

// ─── Theme Tokens ────────────────────────────────────────────────────────────
const LIGHT = {
	bg: "#F8F7F4",
	surface: "#FFFFFF",
	border: "#E8E4DC",
	text: "#1A1814",
	textSecondary: "#6B6560",
	textMuted: "#A09A93",
	accent: "#2D2926",
	inputBg: "#F2EFE8",
	headerOverlay: "rgba(0, 0, 0, 0)",
	toolbarBg: "#FFFFFF",
	toolbarBorder: "#EAE6DE",
	placeholder: "#B0AA9F",
};

const DARK = {
	bg: "#141210",
	surface: "#1E1C19",
	border: "#2E2B27",
	text: "#F2EFE8",
	textSecondary: "#9E998F",
	textMuted: "#5E5A53",
	accent: "#E8C87A",
	inputBg: "#1A1814",
	headerOverlay: "rgba(20,18,16,0.65)",
	toolbarBg: "#1E1C19",
	toolbarBorder: "#2E2B27",
	placeholder: "#4A4640",
};

const HEADER_IMAGE = {
	uri: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
};

// ─── Component ───────────────────────────────────────────────────────────────
export default function NoteEditorScreen({
	note,
	onBack,
}: NoteEditorScreenProps) {
	const systemScheme = useColorScheme();
	const isDark = systemScheme === "dark";
	const t = isDark ? DARK : LIGHT;

	const { width, height } = useWindowDimensions();
	const isTablet = width >= 768;
	const isLandscape = width > height;

	const [title, setTitle] = useState(note?.title ?? "");
	const [content, setContent] = useState(note?.content ?? "");
	const [isSaved, setIsSaved] = useState(false);

	const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
	const charCount = content.length;

	const handleSave = () => {
		if (!title.trim()) {
			Alert.alert("Title required", "Please add a title before saving.");
			return;
		}
		setIsSaved(true);
		setTimeout(() => setIsSaved(false), 2000);
	};

	// Responsive layout values
	const contentPadH = isTablet ? 40 : 20;
	const headerH = isLandscape ? 140 : 220;

	const base = makeStyles(t);

	// Compose styles
	// const editorContentStyle = StyleSheet.compose(base.editorContent, {
	// 	paddingHorizontal: contentPadH,
	// });

	const editorContentStyle = StyleSheet.flatten([
		base.editorContent,
		{
			paddingHorizontal: contentPadH,
		},
	]);

	const titleInputStyle = StyleSheet.flatten([
		base.titleInput,
		isTablet && { fontSize: 30 },
	]);

	return (
		<KeyboardAvoidingView
			style={[base.screen, { backgroundColor: t.bg }]}
			behavior={Platform.OS === "ios" ? "padding" : "height"}
			keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
		>
			<StatusBar
				barStyle="light-content"
				backgroundColor="transparent"
				translucent
			/>

			<ScrollView
				style={base.scroll}
				contentContainerStyle={base.scrollContent}
				keyboardShouldPersistTaps="handled"
				showsVerticalScrollIndicator={false}
			>
				{/* ── Header with ImageBackground ── */}
				<ImageBackground
					source={HEADER_IMAGE}
					style={[base.headerBg, { height: headerH }]}
					resizeMode="cover"
					imageStyle={base.headerImage}
				>
					{/* Gradient overlay */}
					<View
						style={[base.headerOverlay, { backgroundColor: t.headerOverlay }]}
					/>

					{/* Header controls */}
					<View
						style={[base.headerControls, { paddingHorizontal: contentPadH }]}
					>
						{/* Back button */}
						<Pressable
							style={({ pressed }) =>
								StyleSheet.flatten([base.backBtn, pressed && base.btnPressed])
							}
							onPress={onBack}
						>
							<Text style={base.backBtnText}>← Back</Text>
						</Pressable>

						{/* Save button */}
						<Pressable
							style={({ pressed }) =>
								StyleSheet.flatten([
									base.saveBtn,
									isSaved && base.saveBtnSuccess,
									pressed && base.btnPressed,
								])
							}
							onPress={handleSave}
						>
							<Text
								style={[base.saveBtnText, isSaved && base.saveBtnTextSuccess]}
							>
								{isSaved ? "✓ Saved" : "Save"}
							</Text>
						</Pressable>
					</View>

					{/* Header label */}
					<View style={[base.headerLabel, { paddingHorizontal: contentPadH }]}>
						<Text style={base.headerCaption}>
							{note ? "Editing note" : "New note"}
						</Text>
						<Text style={base.headerDate}>
							{new Date().toLocaleDateString("en-IN", {
								weekday: "long",
								month: "long",
								day: "numeric",
							})}
						</Text>
					</View>
				</ImageBackground>

				{/* ── Editor Body ── */}
				<View style={editorContentStyle}>
					{/* Title input */}
					<TextInput
						style={titleInputStyle}
						placeholder="Note title…"
						placeholderTextColor={t.placeholder}
						value={title}
						onChangeText={setTitle}
						maxLength={100}
						returnKeyType="next"
						blurOnSubmit={false}
					/>

					{/* Divider */}
					<View style={base.divider} />

					{/* Body input */}
					<TextInput
						style={base.bodyInput}
						placeholder="Start writing your note here…&#10;&#10;Let your thoughts flow freely. Every idea, no matter how small, is worth capturing."
						placeholderTextColor={t.placeholder}
						value={content}
						onChangeText={setContent}
						multiline
						textAlignVertical="top"
						scrollEnabled={false}
					/>
				</View>
			</ScrollView>

			{/* ── Bottom Toolbar ── */}
			<View
				style={[
					base.toolbar,
					{
						backgroundColor: t.toolbarBg,
						borderTopColor: t.toolbarBorder,
						paddingHorizontal: contentPadH,
					},
				]}
			>
				<View style={base.toolbarStats}>
					<Text style={base.statItem}>
						<Text style={base.statValue}>{wordCount}</Text>{" "}
						<Text style={base.statLabel}>
							{wordCount === 1 ? "word" : "words"}
						</Text>
					</Text>
					<View style={base.statDot} />
					<Text style={base.statItem}>
						<Text style={base.statValue}>{charCount}</Text>{" "}
						<Text style={base.statLabel}>chars</Text>
					</Text>
				</View>

				<View style={base.toolbarActions}>
					<Pressable
						style={({ pressed }) =>
							StyleSheet.flatten([base.toolBtn, pressed && base.btnPressed])
						}
					>
						<Text style={base.toolBtnText}>⋯</Text>
					</Pressable>
					<Pressable
						style={({ pressed }) =>
							StyleSheet.flatten([base.toolSaveBtn, pressed && base.btnPressed])
						}
						onPress={handleSave}
					>
						<Text style={base.toolSaveBtnText}>{isSaved ? "✓" : "↑ Save"}</Text>
					</Pressable>
				</View>
			</View>
		</KeyboardAvoidingView>
	);
}

// ─── Styles Factory ──────────────────────────────────────────────────────────
function makeStyles(t: Theme) {
	return StyleSheet.create({
		screen: {
			flex: 1,
		},
		scroll: {
			flex: 1,
		},
		scrollContent: {
			flexGrow: 1,
			paddingBottom: 24,
		},

		// Header
		headerBg: {
			width: "100%",
			justifyContent: "space-between",
		},
		headerImage: {
			opacity: 0.9,
		},
		headerOverlay: {
			...StyleSheet.absoluteFillObject,
			backgroundColor: "rgba(15, 8, 8, 0.45)",
		},
		headerControls: {
			flexDirection: "row",
			justifyContent: "space-between",
			alignItems: "center",
			paddingTop: 52,
			paddingBottom: 8,
		},

		// Back button
		backBtn: {
			flexDirection: "row",
			alignItems: "center",
			backgroundColor: "rgba(255,255,255,0.18)",
			borderRadius: 100,
			paddingVertical: 8,
			paddingHorizontal: 16,
			borderWidth: 1,
			borderColor: "rgba(255,255,255,0.25)",
			gap: 4,
		},
		backBtnText: {
			color: "#FFFFFF",
			fontSize: 14,
			fontWeight: "600",
			letterSpacing: 0.2,
		},

		// Save button
		saveBtn: {
			backgroundColor: "rgba(255,255,255,0.2)",
			borderRadius: 100,
			paddingVertical: 8,
			paddingHorizontal: 20,
			borderWidth: 1,
			borderColor: "rgba(255,255,255,0.35)",
		},
		saveBtnSuccess: {
			backgroundColor: "rgba(16,185,129,0.3)",
			borderColor: "rgba(16,185,129,0.5)",
		},
		saveBtnText: {
			color: "#FFFFFF",
			fontSize: 14,
			fontWeight: "700",
			letterSpacing: 0.3,
		},
		saveBtnTextSuccess: {
			color: "#A7F3D0",
		},
		btnPressed: {
			opacity: 0.7,
			transform: [{ scale: 0.96 }],
		},

		// Header label
		headerLabel: {
			paddingBottom: 20,
			gap: 2,
		},
		headerCaption: {
			fontSize: 11,
			color: "rgba(255,255,255,0.65)",
			textTransform: "uppercase",
			letterSpacing: 1,
			fontWeight: "600",
		},
		headerDate: {
			fontSize: 18,
			color: "#FFFFFF",
			fontWeight: "700",
			letterSpacing: -0.2,
		},

		// Editor content
		editorContent: {
			flex: 1,
			paddingTop: 28,
		},

		// Title input
		titleInput: {
			fontSize: 26,
			fontWeight: "800",
			color: t.text,
			letterSpacing: -0.5,
			paddingVertical: 0,
			marginBottom: 16,
			lineHeight: 34,
		},

		divider: {
			height: 1,
			backgroundColor: t.border,
			marginBottom: 20,
		},

		// Body input
		bodyInput: {
			fontSize: 16,
			color: t.text,
			lineHeight: 26,
			paddingVertical: 0,
			minHeight: 300,
			textAlignVertical: "top",
		},

		// Toolbar
		toolbar: {
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "space-between",
			paddingVertical: 12,
			borderTopWidth: 1,
		},
		toolbarStats: {
			flexDirection: "row",
			alignItems: "center",
			gap: 8,
		},
		statItem: {
			fontSize: 13,
		},
		statValue: {
			color: t.text,
			fontWeight: "700",
		},
		statLabel: {
			color: t.textMuted,
		},
		statDot: {
			width: 3,
			height: 3,
			borderRadius: 1.5,
			backgroundColor: t.textMuted,
		},
		toolbarActions: {
			flexDirection: "row",
			alignItems: "center",
			gap: 10,
		},
		toolBtn: {
			width: 38,
			height: 38,
			borderRadius: 10,
			backgroundColor: t.inputBg,
			alignItems: "center",
			justifyContent: "center",
			borderWidth: 1,
			borderColor: t.border,
		},
		toolBtnText: {
			fontSize: 20,
			color: t.textSecondary,
			lineHeight: 24,
		},
		toolSaveBtn: {
			height: 38,
			paddingHorizontal: 18,
			borderRadius: 10,
			backgroundColor: t.accent,
			alignItems: "center",
			justifyContent: "center",
		},
		toolSaveBtnText: {
			fontSize: 13,
			fontWeight: "700",
			color: "#FFFFFF",
			letterSpacing: 0.3,
		},
	});
}
