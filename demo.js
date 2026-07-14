const practiceProblems = Object.freeze([
  {
    title: "練習 1",
    question: "63枚のシールを、7人に同じ数ずつ分けます。1人分は何枚ですか。",
    answer: "63 ÷ 7 = 9 なので、1人分は9枚です。",
  },
  {
    title: "練習 2",
    question: "72ページの本を、9日で同じページ数ずつ読みます。1日に何ページ読みますか。",
    answer: "72 ÷ 9 = 8 なので、1日に8ページ読みます。",
  },
  {
    title: "練習 3",
    question: "56個の花の種を、8つの袋に同じ数ずつ入れます。1袋には何個入りますか。",
    answer: "56 ÷ 8 = 7 なので、1袋には7個入ります。",
  },
]);

const showPracticeButton = document.querySelector("#show-practice");
const practiceList = document.querySelector("#practice-list");
const demoStatus = document.querySelector("#demo-status");

function createPracticeCard(problem) {
  const article = document.createElement("article");
  article.className = "practice-card";

  const title = document.createElement("h3");
  title.textContent = problem.title;

  const question = document.createElement("p");
  question.textContent = problem.question;

  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = "答えを見る";

  const answer = document.createElement("p");
  answer.textContent = problem.answer;

  details.append(summary, answer);
  article.append(title, question, details);
  return article;
}

function showPracticeProblems() {
  const cards = practiceProblems.map(createPracticeCard);
  practiceList.replaceChildren(...cards);
  practiceList.hidden = false;
  showPracticeButton.disabled = true;
  showPracticeButton.textContent = "練習問題を表示しました";
  demoStatus.textContent = "固定の練習問題を3問表示しました。答えはそれぞれの問題で確認できます。";
}

showPracticeButton.addEventListener("click", showPracticeProblems);
