"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export default function DashboardPage() {
  const savedUser = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("currentUser"),
    () => null
  );
  const savedSubjects = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("followedSubjects"),
    () => null
  );
  const savedResults = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("quizResults"),
    () => null
  );
  const savedProgress = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("studyProgress"),
    () => null
  );

  const currentUser = savedUser ? JSON.parse(savedUser) : null;

  const parsedSubjects = savedSubjects ? JSON.parse(savedSubjects) : [];
  const followedSubjects = Array.isArray(parsedSubjects) ? parsedSubjects : [];

  const parsedResults = savedResults ? JSON.parse(savedResults) : [];
  const quizResults = Array.isArray(parsedResults) ? parsedResults : [];

  let studyProgress = 0;
  if (savedProgress) {
    const parsedProgress = JSON.parse(savedProgress);
    if (typeof parsedProgress === "number") {
      studyProgress = parsedProgress;
    } else if (Array.isArray(parsedProgress)) {
      studyProgress = parsedProgress.length;
    } else if (parsedProgress && typeof parsedProgress.completed === "number") {
      studyProgress = parsedProgress.completed;
    }
  }

  return (
    <main>
      <h1>Dashboard</h1>

      <section>
        <h2>Account</h2>
        {currentUser ? (
          <p>
            Welcome, {currentUser.name} ({currentUser.email}).
          </p>
        ) : (
          <p>
            You are not logged in. Please visit the{" "}
            <Link href="/login">Login page</Link> to sign in or register.
          </p>
        )}
      </section>

      <hr />

      <section>
        <h2>Followed Subjects</h2>
        {followedSubjects.length === 0 ? (
          <p>You have not followed any subjects yet.</p>
        ) : (
          <ul>
            {followedSubjects.map((subject, index) => (
              <li key={index}>
                {typeof subject === "string"
                  ? subject
                  : subject.name || subject.title}
              </li>
            ))}
          </ul>
        )}
      </section>

      <hr />

      <section>
        <h2>Quiz History</h2>
        {quizResults.length === 0 ? (
          <p>
            No quiz results yet. <Link href="/quiz">Take a quiz</Link> to start
            your history.
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Score</th>
                <th>Correct / Total</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {quizResults.map((result, index) => {
                if (typeof result === "string") {
                  return (
                    <tr key={index}>
                      <td>{result}</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                    </tr>
                  );
                }

                return (
                  <tr key={index}>
                    <td>{result.subject || "Quiz"}</td>
                    <td>{result.score}%</td>
                    <td>
                      {result.correct}/{result.total}
                    </td>
                    <td>{result.date || "-"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>

      <hr />

      <section>
        <h2>Study Progress</h2>
        <p>Completed lessons: {studyProgress}</p>
      </section>
    </main>
  );
}
