// ProgrammingPracticeQuizDPDK.tsx

import React, { useState, useEffect } from 'react';
import ProgrammingPracticeQuiz from '../../../../components/quiz/ProgrammingPracticeQuiz';

import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import EyeIcon from '@/components/view/EyeIcon';
import ViewCounter from '@/components/view/ViewCounter';
import LikeButton from '@/components/like/LikeButton';

interface Question {
	id: number;
	question: string;
	options: string[];
	correctAnswer: number;
	explanation: string;
}

export default function NotionShortcuts0110(): React.JSX.Element {
	// Danh sách câu hỏi về Notion cơ bản
	const questions: Question[] = [
		{
			id: 1,
			question: "Which keyboard shortcut is used to open the Quick Find search bar in Notion?",
			options: [
				"Ctrl + K",
				"Ctrl + P",
				"Ctrl + F",
				"Both a and b"
			],
			correctAnswer: 3,
			explanation: "In Notion, both Ctrl + K and Ctrl + P open the Quick Find search modal, allowing you to instantly jump to any page or recent document."
		},
		{
			id: 2,
			question: "What happens when you type / (forward slash) on a new line in Notion?",
			options: [
				"It inserts a divider line",
				"It creates a new sub-page",
				"It opens the command menu to choose block types",
				"It starts a bulleted list"
			],
			correctAnswer: 2,
			explanation: "The forward slash / triggers Notion's signature slash command menu, where you can select headings, databases, callouts, images, and other content blocks."
		},
		{
			id: 3,
			question: "Which shortcut allows you to quickly duplicate the currently selected block in Notion?",
			options: [
				"Ctrl + C",
				"Ctrl + D",
				"Ctrl + Shift + D",
				"Alt + Drag"
			],
			correctAnswer: 1,
			explanation: "Pressing Ctrl + D duplicates the selected block directly below the original. (Note: Alt + Drag also duplicates a block when using a mouse, though Ctrl + D is the keyboard shortcut)."
		},
		{
			id: 4,
			question: "How do you turn any selected block into a Toggle List using a keyboard shortcut in Notion?",
			options: [
				"Ctrl + Shift + 7",
				"Ctrl + Shift + 6",
				"Ctrl + Shift + 4",
				"Ctrl + Shift + 9"
			],
			correctAnswer: 0,
			explanation: "Pressing Ctrl + Shift + 7 turns the selected block into a Toggle List (you can also type > followed by a space at the start of a line to create a toggle list via Markdown)."
		},
		{
			id: 5,
			question: "Which Markdown shortcut creates a horizontal divider line across the page in Notion?",
			options: [
				"===",
				"***",
				"---",
				"___"
			],
			correctAnswer: 2,
			explanation: "Typing three hyphens (---) automatically converts into a clean horizontal divider line in Notion."
		},
		{
			id: 6,
			question: "How can you quickly add a comment to a selected block or highlighted text in Notion?",
			options: [
				"Ctrl + Alt + C",
				"Ctrl + /",
				"Ctrl + Shift + K",
				"Ctrl + Shift + M"
			],
			correctAnswer: 3,
			explanation: "Pressing Ctrl + Shift + M opens the comment box on the selected text or block so you can leave notes or mention teammates."
		},
		{
			id: 7,
			question: "Which shortcut toggles between Light Mode and Dark Mode in Notion?",
			options: [
				"Ctrl + Shift + D",
				"Ctrl + Shift + L",
				"Ctrl + Alt + L",
				"Ctrl + Shift + N"
			],
			correctAnswer: 1,
			explanation: "Pressing Ctrl + Shift + L switches Notion's interface appearance between light mode and dark mode instantly."
		},
		{
			id: 8,
			question: "What is the keyboard shortcut to go back to the previously visited page inside Notion?",
			options: [
				"Ctrl + [",
				"Ctrl + B",
				"Ctrl + Left Arrow",
				"Alt + Z"
			],
			correctAnswer: 0,
			explanation: "Ctrl + [ navigates backward through your page history, while Ctrl + ] navigates forward."
		},
		{
			id: 9,
			question: "Which Markdown shortcut creates a Checkbox (To-do list item) in Notion?",
			options: [
				"() followed by a space",
				"[] followed by a space",
				"-x followed by a space",
				"<> followed by a space"
			],
			correctAnswer: 1,
			explanation: "Typing an open and close square bracket ([]) followed by a space immediately creates an interactive to-do checkbox."
		},
		{
			id: 10,
			question: "How do you open the sidebar (Show/Hide Sidebar) using a keyboard shortcut in Notion?",
			options: [
				"Ctrl + \\",
				"Ctrl + S",
				"Ctrl + Shift + S",
				"Ctrl + E"
			],
			correctAnswer: 0,
			explanation: "Pressing Ctrl + \ (backslash) quickly toggles the left sidebar on or off, giving you more horizontal writing space."
		}
	];

	return (

		<main className="image image2">
		
			<article>
				
				<h4><HashLink smooth to="/learning#notion-shortcuts-quiz"><mark className="highlight-tertiary-padding-4-8">Notion Shortcuts Quiz</mark></HashLink></h4>
				
				<header className="quiz-header">
					<h1 className="margin-y-50 text-center">Notion Shortcuts 01-10</h1>
					<p className="subtitle text-center">Test your knowledge of fundamental Notion Shortcuts</p>
				</header>
	
				{/* This is the content of Notion Shortcuts Quiz. */}
	
				<ProgrammingPracticeQuiz questions={questions} />
	
				<div className="viewcounter">
	
					<div className="post-date no-margin">
						<span>deCEMber 31, 2026 · by 💎GEM ·</span>
					</div>
	
				</div>
	
			</article>
	
		</main>
	);
};