"use client";

import { useState } from "react";
import { subjects } from "../../data/subjects";
import { questions } from "../../data/questions";

export default function PracticePage() {
  const [selectedSlug, setSelectedSlug] = useState("");
  const [searchText, setSearchText] = useState("");

  const selectedSubject = subjects.find(
    (subject) => subject.slug === selectedSlug
  );
  const search = searchText.toLowerCase().trim();

  const visibleQuestions = questions.filter((item) => {
    const matchesSubject =
      selectedSlug === "" || item.subject === selectedSlug;
    const matchesSearch =
      search === "" ||
      item.question.toLowerCase().includes(search) ||
      item.options.some((option) => option.toLowerCase().includes(search));
    return matchesSubject && matchesSearch;
  });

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
          <option value="">All subjects</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.slug}>
              {subject.title}
            </option>
          ))}
        </select>
      </p>

      <p>
        <label htmlFor="practice-search">Search: </label>
        <input
          id="practice-search"
          type="text"
          placeholder="Search questions or options"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </p>

      <hr />

      <h2>{selectedSubject ? selectedSubject.title : "All subjects"}</h2>
      <p>{visibleQuestions.length} questions available.</p>

      {visibleQuestions.length === 0 ? (
        <p>No matching questions found</p>
      ) : (
        <ol>
          {visibleQuestions.map((item) => {
            const itemSubject = subjects.find(
              (subject) => subject.slug === item.subject
            );
            return (
              <li key={item.id}>
                <p>{itemSubject ? itemSubject.title : item.subject}</p>
                <h3>{item.question}</h3>
                <ul>
                  {item.options.map((option, index) => (
                    <li key={index}>{option}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      )}
    </main>
  );
}
