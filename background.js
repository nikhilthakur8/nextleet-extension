const PROBLEMS_URL = "https://leetcode.com/api/problems/all/";
const GRAPHQL_URL = "https://leetcode.com/graphql/";
const SOLVED = "ac";
const PAGE_SIZE = 1000;
const MAX_PAGES = 10;
const PROGRESS_QUERY = `
	query solvedQuestions($filters: UserProgressQuestionListInput) {
		userStatus {
			username
		}
		userProgressQuestionList(filters: $filters) {
			totalNum
			questions {
				titleSlug
				lastSubmittedAt
			}
		}
	}
`;

const readJson = async (url, options) => {
	const response = await fetch(url, { credentials: "include", ...options });
	if (!response.ok) throw new Error(`LeetCode returned ${response.status}`);
	return response.json();
};

const getProgressPage = async (skip) => {
	const { data } = await readJson(GRAPHQL_URL, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			query: PROGRESS_QUERY,
			variables: {
				filters: { skip, limit: PAGE_SIZE, questionStatus: "SOLVED" },
			},
		}),
	});
	return {
		username: data.userStatus.username,
		total: data.userProgressQuestionList.totalNum,
		questions: data.userProgressQuestionList.questions,
	};
};

const getDates = async (username) => {
	const dates = {};
	for (let page = 0; page < MAX_PAGES; page++) {
		const progress = await getProgressPage(page * PAGE_SIZE);
		if (progress.username !== username) return {};
		progress.questions.forEach(({ titleSlug, lastSubmittedAt }) => {
			if (lastSubmittedAt) dates[titleSlug] = lastSubmittedAt;
		});
		if ((page + 1) * PAGE_SIZE >= progress.total) break;
	}
	return dates;
};

const getSolvedQuestions = async () => {
	const { user_name: username, stat_status_pairs: questions } =
		await readJson(PROBLEMS_URL);
	if (!username) return { error: "signed-out" };

	return {
		username,
		solved: questions
			.filter(({ status }) => status === SOLVED)
			.map(({ stat }) => stat.question__title_slug),
		dates: await getDates(username).catch(() => ({})),
	};
};

chrome.runtime.onMessageExternal.addListener((message, sender, sendResponse) => {
	if (message?.type !== "get-solved-questions") return;
	getSolvedQuestions()
		.then(sendResponse)
		.catch(({ message }) => sendResponse({ error: "failed", message }));
	return true;
});
