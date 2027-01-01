"use client";

import { useState } from "react";
import Link from "next/link";
import { subjects } from "../../data/subjects";

export default function SubjectsPage() {
  const [keyword, setKeyword] = useState("");
  const search = keyword.toLowerCase().trim();

  const matchedSubjects = [];
  for (const subject of subjects) {
    const subjectMatches =
      subject.title.toLowerCase().includes(search) ||
      subject.description.toLowerCase().includes(search);
    const matchedTopics = subject.topics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(search) ||
        topic.content.toLowerCase().includes(search)
    );

    if (search === "" || subjectMatches || matchedTopics.length > 0) {
      matchedSubjects.push({
        ...subject,
        shownTopics:
          search === "" || subjectMatches ? subject.topics : matchedTopics,
      });
    }
  }

  return (
    <main>
      <h1>Subjects</h1>
      <p>Choose a subject to read its topics and learning materials.</p>

      <p>
        <label htmlFor="subject-search">Search: </label>
        <input
          id="subject-search"
          type="text"
          placeholder="Search subjects or topics"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </p>

      {matchedSubjects.length === 0 ? (
        <p>No matching subjects found.</p>
      ) : (
        <ul>
          {matchedSubjects.map((subject) => (
            <li key={subject.id}>
              <h2>
                <Link href={`/subjects/${subject.slug}`}>{subject.title}</Link>
              </h2>
              <p>{subject.description}</p>
              <h3>Topics</h3>
              <ul>
                {subject.shownTopics.map((topic, index) => (
                  <li key={index}>{topic.title}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
