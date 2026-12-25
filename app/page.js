import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>L5 SOD Learning Platform</h1>
      <p>
        Welcome to our learning platform. Here you can study subjects, practice
        questions, take quizzes, and track your progress.
      </p>

      <h2>How to start</h2>
      <ol>
        <li>Open the Login page to sign in to your account.</li>
        <li>Visit Subjects to pick a topic you want to learn.</li>
        <li>Use Practice to work through exercises.</li>
        <li>Take a Quiz to test what you learned.</li>
        <li>Check your Dashboard to see your progress.</li>
      </ol>

      <p>
        <Link href="/subjects">Browse Subjects</Link>
      </p>
      <p>
        <Link href="/login">Login</Link>
      </p>
    </main>
  );
}
