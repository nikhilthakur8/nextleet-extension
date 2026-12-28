const PROBLEMS_URL = "https://leetcode.com/api/problems/all/";
const SOLVED = "ac";

const getSolvedQuestions = async () => {
	const response = await fetch(PROBLEMS_URL, { credentials: "include" });
	if (!response.ok) throw new Error(`LeetCode returned ${response.status}`);

	const { user_name: username, stat_status_pairs: questions } =
		await response.json();
	if (!username) return { error: "signed-out" };

	return {
		username,
		solved: questions
			.filter(({ status }) => status === SOLVED)
			.map(({ stat }) => stat.question__title_slug),
	};
};

chrome.runtime.onMessageExternal.addListener((message, sender, sendResponse) => {
	if (message?.type !== "get-solved-questions") return;
	getSolvedQuestions()
		.then(sendResponse)
		.catch(({ message }) => sendResponse({ error: "failed", message }));
	return true;
});
