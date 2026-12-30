"use client";

import { useState } from "react";
import { subjects } from "../../data/subjects";
import { questions } from "../../data/questions";

export default function PracticePage() {
  const [selectedSlug, setSelectedSlug] = useState(subjects[0].slug);

  const selectedSubject = subjects.find(
    (subject) => subject.slug === selectedSlug
  );
  const subjectQuestions = questions.filter(
    (question) => question.subject === selectedSlug
  );

  return (
    <main>
      <h1>Practice Questions</h1>
      <p>Pick a subject to browse national examination practice questions.</p>

      <p>
        <label htmlFor="practice-subject">Subject: </label>
        <select
          id="practice-subject"
          value={selectedSlug}
          onChange={(e) => setSelectedSlug(e.target.value)}
        >
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.slug}>
              {subject.title}
            </option>
          ))}
        </select>
      </p>

      <hr />

      <h2>{selectedSubject.title}</h2>
      <p>{subjectQuestions.length} questions available.</p>

      <ol>
        {subjectQuestions.map((item) => (
          <li key={item.id}>
            <h3>{item.question}</h3>
            <ul>
              {item.options.map((option, index) => (
                <li key={index}>{option}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </main>
  );
}
