(() => {
  function mountQuiz() {
    const quizSet = document.querySelector(".exam-quiz-set");
    if (!quizSet || quizSet.dataset.ready) return;
    quizSet.dataset.ready = "true";

    const nav = quizSet.querySelector(".exam-quiz-nav");
    const buttons = [...nav.querySelectorAll("button")];
    const panels = [...quizSet.querySelectorAll(".exam-quiz-panel")];

    function selectVariant(variant) {
      buttons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.variant === variant));
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.variant !== variant; });
    }

    buttons.forEach(button => {
      button.addEventListener("click", () => selectVariant(button.dataset.variant));
    });
    selectVariant(buttons[0].dataset.variant);
    nav.hidden = false;

    panels.forEach(panel => {
      const quiz = panel.querySelector(".exam-quiz");
      const key = panel.querySelector(".exam-quiz__key");
      const actions = quiz.querySelector(".exam-quiz__actions");
      const result = quiz.querySelector(".exam-quiz__result");
      const questions = [...quiz.querySelectorAll("fieldset")];
      const submit = quiz.querySelector("button[type=submit]");
      actions.hidden = false;
      key.hidden = true;

      quiz.addEventListener("submit", event => {
        event.preventDefault();
        const errors = [];
        questions.forEach((question, index) => {
          const selected = question.querySelector("input:checked");
          if (selected.value !== "1") errors.push(index + 1);
          question.querySelectorAll("input").forEach(input => {
            const label = input.closest("label");
            if (input.value === "1") label.classList.add("exam-quiz__correct");
            if (input.checked && input.value === "0") label.classList.add("exam-quiz__wrong");
            input.disabled = true;
          });
          question.querySelector(".exam-quiz__feedback").hidden = false;
        });
        submit.disabled = true;
        const score = questions.length - errors.length;
        result.textContent = errors.length
          ? `Верно: ${score} из ${questions.length}. Повторите вопросы ${errors.join(", ")}.`
          : `Верно: ${score} из ${questions.length}.`;
      });

      quiz.addEventListener("reset", () => {
        questions.forEach(question => {
          question.querySelectorAll("input").forEach(input => {
            input.disabled = false;
            input.closest("label").classList.remove("exam-quiz__correct", "exam-quiz__wrong");
          });
          question.querySelector(".exam-quiz__feedback").hidden = true;
        });
        submit.disabled = false;
        result.textContent = "";
      });
    });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(mountQuiz);
  } else {
    document.addEventListener("DOMContentLoaded", mountQuiz, { once: true });
  }
})();
