(() => {
  const answerLetters = [..."АБВГДЕЖЗИ"];

  function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }
    return shuffled;
  }

  function createRandomQuestion(template, index) {
    const question = template.cloneNode(true);
    const legend = question.querySelector("legend");
    legend.textContent = legend.textContent.replace(/^\d+\./, `${index + 1}.`);
    const feedback = question.querySelector(".exam-quiz__feedback");

    shuffle(question.querySelectorAll("label")).forEach((label, answerIndex) => {
      const input = label.querySelector("input");
      const text = label.querySelector("span");
      const letter = answerLetters[answerIndex];
      input.name = `q${index + 1}`;
      text.textContent = text.textContent.replace(/^[АБВГДЕЖЗИ]\./, `${letter}.`);
      if (input.value === "1") {
        feedback.querySelector("strong").textContent = `Ответ ${letter}.`;
      }
      question.insertBefore(label, feedback);
    });
    return question;
  }

  function mountQuiz() {
    const quizSet = document.querySelector(".exam-quiz-set");
    if (!quizSet || quizSet.dataset.ready) return;
    quizSet.dataset.ready = "true";

    const nav = quizSet.querySelector(".exam-quiz-nav");
    const buttons = [...nav.querySelectorAll("button")];
    const panels = [...quizSet.querySelectorAll(".exam-quiz-panel")];
    const questionBank = [...quizSet.querySelectorAll(".exam-quiz fieldset")]
      .map(question => question.cloneNode(true));
    const shishkinQuestions = questionBank.filter(question => question.dataset.lecturer === "shishkin");
    const kolosnitsynaQuestions = questionBank.filter(question => question.dataset.lecturer === "kolosnitsyna");
    const randomQuiz = quizSet.querySelector("#social-quiz-random");
    const randomActions = randomQuiz.querySelector(".exam-quiz__actions");

    function newRandomTest() {
      randomQuiz.reset();
      randomQuiz.querySelectorAll("fieldset").forEach(question => question.remove());
      const questions = [
        ...shuffle(shishkinQuestions).slice(0, 6),
        ...shuffle(kolosnitsynaQuestions).slice(0, 4),
      ].map(createRandomQuestion);
      randomActions.before(...questions);
    }

    function selectVariant(variant) {
      if (variant === "random" && !randomQuiz.querySelector("fieldset")) newRandomTest();
      buttons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.variant === variant));
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.variant !== variant; });
    }

    buttons.forEach(button => {
      button.addEventListener("click", () => selectVariant(button.dataset.variant));
    });
    quizSet.querySelector("#social-quiz-new").addEventListener("click", newRandomTest);
    selectVariant(buttons[0].dataset.variant);
    nav.hidden = false;

    panels.forEach(panel => {
      const quiz = panel.querySelector(".exam-quiz");
      const key = panel.querySelector(".exam-quiz__key");
      const actions = quiz.querySelector(".exam-quiz__actions");
      const result = quiz.querySelector(".exam-quiz__result");
      const submit = quiz.querySelector("button[type=submit]");
      actions.hidden = false;
      if (key) key.hidden = true;

      quiz.addEventListener("submit", event => {
        event.preventDefault();
        const questions = [...quiz.querySelectorAll("fieldset")];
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
        quiz.querySelectorAll("fieldset").forEach(question => {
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
