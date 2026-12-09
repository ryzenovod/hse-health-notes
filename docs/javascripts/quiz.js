(() => {
  function mountQuiz() {
    const quiz = document.querySelector("#social-quiz");
    if (!quiz || quiz.dataset.ready) return;
    quiz.dataset.ready = "true";

    const actions = quiz.querySelector(".exam-quiz__actions");
    const result = quiz.querySelector(".exam-quiz__result");
    const total = quiz.querySelectorAll("fieldset").length;
    actions.hidden = false;

    quiz.addEventListener("submit", event => {
      event.preventDefault();
      const answers = [...new FormData(quiz).values()];
      const errors = answers.flatMap((answer, index) => answer === "0" ? [index + 1] : []);
      const score = total - errors.length;
      result.textContent = errors.length
        ? `Верно: ${score} из ${total}. Повторите вопросы ${errors.join(", ")}.`
        : `Верно: ${score} из ${total}.`;
    });

    quiz.addEventListener("change", () => { result.textContent = ""; });
    quiz.addEventListener("reset", () => { result.textContent = ""; });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(mountQuiz);
  } else {
    document.addEventListener("DOMContentLoaded", mountQuiz, { once: true });
  }
})();
