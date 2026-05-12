import React from "react";

import { Text, Pressable, StyleSheet, ViewStyle } from "react-native";

import { Note } from "../types/Types";

interface NoteCardProps {
	note: Note;
	isDark: boolean;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, isDark }) => {
	const cardStyle: ViewStyle = StyleSheet.flatten([
		styles.card,
		{
			backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
		},
	]);

	return (
		<Pressable
			android_ripple={{
				color: "#d4d4d4",
			}}
			style={({ pressed }) => [cardStyle, pressed && styles.pressedCard]}
		>
			<Text
				style={[
					styles.title,

					{
						color: isDark ? "#FFFFFF" : "#111111",
					},
				]}
			>
				{note.title}
			</Text>

			<Text
				numberOfLines={2}
				style={[
					styles.content,

					{
						color: isDark ? "#B3B3B3" : "#666666",
					},
				]}
			>
				{note.content}
			</Text>

			<Text
				style={[
					styles.date,

					{
						color: isDark ? "#7C7C7C" : "#999999",
					},
				]}
			>
				{note.date}
			</Text>
		</Pressable>
	);
};

export default NoteCard;

const styles = StyleSheet.create({
	card: {
		padding: 18,
		borderRadius: 18,
		marginBottom: 16,
	},

	pressedCard: {
		opacity: 0.9,
		transform: [{ scale: 0.98 }],
	},

	title: {
		fontSize: 18,
		fontWeight: "700",
		marginBottom: 10,
	},

	content: {
		fontSize: 14,
		lineHeight: 22,
		marginBottom: 14,
	},

	date: {
		fontSize: 12,
		fontWeight: "500",
	},
});
