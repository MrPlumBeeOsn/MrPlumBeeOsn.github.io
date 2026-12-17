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

export default function ChromeShortcuts0110(): React.JSX.Element {
	// Danh sách câu hỏi về Chrome shortcuts
	const questions: Question[] = [
		{
			id: 1,
			question: "Which shortcut opens the Downloads tab in Google Chrome on Windows?",
			options: [
				"Ctrl + D",
				"Ctrl + H",
				"Ctrl + J",
				"Ctrl + Shift + J"
			],
			correctAnswer: 2,
			explanation: "Ctrl + J opens the Downloads page in a new tab, whereas Ctrl + H opens History, Ctrl + D bookmarks the current page, and Ctrl + Shift + J opens the Console panel in Developer Tools."
		},
		{
			id: 2,
			question: "Which shortcut jumps directly to the rightmost tab in Google Chrome on Windows?",
			options: [
				"Ctrl + 8",
				"Ctrl + 0",
				"Alt + 9",
				"Ctrl + 9"
			],
			correctAnswer: 3,
			explanation: "Ctrl + 9 switches directly to the last (rightmost) tab in the window, while Ctrl + 1 through Ctrl + 8 jump to tabs one through eight and Ctrl + 0 resets zoom to 100%."
		},
		{
			id: 3,
			question: "Which shortcut opens the History page in a new tab in Google Chrome on Windows?",
			options: [
				"Ctrl + H",
				"Ctrl + Shift + H",
				"Alt + H",
				"Ctrl + Y"
			],
			correctAnswer: 0,
			explanation: "Ctrl + H opens the browsing History tab, whereas Ctrl + Shift + H does not open Chrome history and Alt + H is not a standard Chrome tab shortcut on Windows."
		},
		{
			id: 4,
			question: "Which shortcut opens the HTML page source of the current webpage in Google Chrome on Windows?",
			options: [
				"Ctrl + S",
				"Ctrl + Shift + I",
				"Ctrl + U",
				"Alt + U"
			],
			correctAnswer: 2,
			explanation: "Ctrl + U displays the read-only HTML source code of the active webpage, whereas Ctrl + S saves the page and Ctrl + Shift + I opens Developer Tools."
		},
		{
			id: 5,
			question: "Which shortcut moves focus to the address bar in Google Chrome on Windows?",
			options: [
				"Alt + D",
				"Ctrl + L",
				"Ctrl + Shift + L",
				"F4"
			],
			correctAnswer: 1,
			explanation: "Ctrl + L (like Alt + D or Ctrl + E) highlights the address bar so you can type a URL or search query immediately, while F4 opens the address bar dropdown list."
		},
		{
			id: 6,
			question: "Which shortcut opens the Chrome Task Manager in Google Chrome on Windows?",
			options: [
				"Ctrl + Shift + Esc",
				"Alt + Shift + Esc",
				"Ctrl + Esc",
				"Shift + Esc"
			],
			correctAnswer: 3,
			explanation: "Shift + Esc opens Chrome's built-in Task Manager to inspect memory and CPU usage per tab or extension, whereas Ctrl + Shift + Esc opens the Windows Task Manager."
		},
		{
			id: 7,
			question: "Which shortcut reopens the most recently closed tab in Google Chrome on Windows?",
			options: [
				"Ctrl + Shift + T",
				"Ctrl + Alt + T",
				"Shift + T",
				"Alt + Shift + T"
			],
			correctAnswer: 0,
			explanation: "Ctrl + Shift + T reopens closed tabs in reverse order of closing (and can also restore a closed window), while the other combinations do not reopen closed tabs in Chrome."
		},
		{
			id: 8,
			question: "Which shortcut opens a new Incognito window in Google Chrome on Windows?",
			options: [
				"Ctrl + Alt + N",
				"Ctrl + Shift + N",
				"Alt + N",
				"Shift + N"
			],
			correctAnswer: 1,
			explanation: "Ctrl + Shift + N launches a new Incognito window where browsing history, cookies, and form data are not saved after closing the window."
		},
		{
			id: 9,
			question: "Which shortcut forces a reload that ignores cached content in Google Chrome on Windows?",
			options: [
				"Ctrl + F5",
				"Alt + F5",
				"Ctrl + Shift + R",
				"Shift + R"
			],
			correctAnswer: 2,
			explanation: "Ctrl + Shift + R (or Ctrl + F5) performs a hard reload that bypasses cached files for the current page, whereas a plain reload uses cached assets when available."
		},
		{
			id: 10,
			question: "Which shortcut opens Developer Tools directly to the Console panel in Google Chrome on Windows?",
			options: [
				"Ctrl + Shift + C",
				"Ctrl + Shift + M",
				"Alt + Shift + J",
				"Ctrl + Shift + J"
			],
			correctAnswer: 3,
			explanation: "Ctrl + Shift + J opens Developer Tools focused on the Console panel, whereas Ctrl + Shift + C toggles element inspection mode and Ctrl + Shift + M toggles device toolbar mode."
		}
	];

	return (

		<main className="image image2">
		
			<article>
				
				<h4><HashLink smooth to="/learning#chrome-shortcuts-quiz"><mark className="highlight-tertiary-padding-4-8">Chrome Shortcuts Quiz</mark></HashLink></h4>

				<header className="quiz-header">
					<h1 className="margin-y-50 text-center">Chrome Shortcuts 01-10</h1>
					<p className="subtitle text-center">Test your knowledge of fundamental Chrome Shortcuts</p>
				</header>
	
				{/* This is the content of VS Code Quiz. */}
	
				<ProgrammingPracticeQuiz questions={questions} />
	
				<div className="viewcounter">
	
					<div className="post-date no-margin">
						<span>deCEMber 17, 2026 · by 💎GEM ·</span>
					</div>
	
				</div>
	
			</article>
	
		</main>
	);
};