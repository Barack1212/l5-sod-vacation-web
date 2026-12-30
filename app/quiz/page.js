"use client";

import { useState } from "react";
import { subjects } from "../../data/subjects";
import { questions } from "../../data/questions";

export default function QuizPage() {
  const [selectedSlug, setSelectedSlug] = useState(subjects[0].slug);
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  const selectedSubject = subjects.find(
    (subject) => subject.slug === selectedSlug
  );
  const quizQuestions = questions.filter(
    (question) => question.subject === selectedSlug
  );

  function handleStart() {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    setStarted(true);
  }

  function handleOptionChange(questionId, option) {
    setAnswers({
      ...answers,
      [questionId]: option,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    let correctCount = 0;
    for (let i = 0; i < quizQuestions.length; i++) {
      const q = quizQuestions[i];
      if (answers[q.id] === q.answer) {
        correctCount++;
      }
    }

    const totalQuestions = quizQuestions.length;
    const score = Math.round((correctCount / totalQuestions) * 100);

    const newResult = {
      subject: selectedSubject.title,
      score,
      correct: correctCount,
      total: totalQuestions,
      date: new Date().toLocaleDateString(),
    };

    const savedResults = localStorage.getItem("quizResults");
    const parsedResults = savedResults ? JSON.parse(savedResults) : [];
    const updatedResults = Array.isArray(parsedResults)
      ? [...parsedResults, newResult]
      : [newResult];
    localStorage.setItem("quizResults", JSON.stringify(updatedResults));

    const savedProgress = localStorage.getItem("studyProgress");
    const parsedProgress = savedProgress ? JSON.parse(savedProgress) : 0;
    const nextProgress =
      typeof parsedProgress === "number" ? parsedProgress + 1 : 1;
    localStorage.setItem("studyProgress", JSON.stringify(nextProgress));

    window.dispatchEvent(new Event("storage"));

    setResult(newResult);
    setSubmitted(true);
  }

  function handleRetake() {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
  }

  function handleChangeSubject(slug) {
    setSelectedSlug(slug);
    setStarted(false);
    setAnswers({});
    setSubmitted(false);
    setResult(null);
  }

  return (
    <main>
      <h1>Quiz</h1>

      <p>
        <label htmlFor="quiz-subject">Choose a subject: </label>
        <select
          id="quiz-subject"
          value={selectedSlug}
          onChange={(e) => handleChangeSubject(e.target.value)}
        >
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.slug}>
              {subject.title}
            </option>
          ))}
        </select>
      </p>

      {!started && (
        <p>
          <button type="button" onClick={handleStart}>
            Start Quiz
          </button>
        </p>
      )}

      {started && !submitted && (
        <section>
          <hr />
          <h2>{selectedSubject.title} Quiz</h2>
          <form onSubmit={handleSubmit}>
            <ol>
              {quizQuestions.map((item) => (
                <li key={item.id}>
                  <p>{item.question}</p>
                  {item.options.map((option, index) => (
                    <p key={index}>
                      <label>
                        <input
                          type="radio"
                          name={item.id}
                          value={option}
                          checked={answers[item.id] === option}
                          onChange={() => handleOptionChange(item.id, option)}
                        />{" "}
                        {option}
                      </label>
                    </p>
                  ))}
                </li>
              ))}
            </ol>
            <button type="submit">Submit Quiz</button>
          </form>
        </section>
      )}

      {submitted && result && (
        <section>
          <hr />
          <h2>Quiz Results</h2>
          <p>Subject: {result.subject}</p>
          <p>Score: {result.score}%</p>
          <p>
            Correct answers: {result.correct} out of {result.total}
          </p>
          <p>Date: {result.date}</p>
          <p>
            <button type="button" onClick={handleRetake}>
              Retake Quiz
            </button>
          </p>

          <h3>Answer Review</h3>
          <ol>
            {quizQuestions.map((item) => (
              <li key={item.id}>
                <p>{item.question}</p>
                <p>Your answer: {answers[item.id] || "Not answered"}</p>
                <p>Correct answer: {item.answer}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </main>
  );
}
