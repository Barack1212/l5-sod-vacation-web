import Link from "next/link";
import { subjects } from "../../data/subjects";

export default function SubjectsPage() {
  return (
    <main>
      <h1>Subjects</h1>
      <p>Choose a subject to read its topics and learning materials.</p>

      <ul>
        {subjects.map((subject) => (
          <li key={subject.id}>
            <h2>
              <Link href={`/subjects/${subject.slug}`}>{subject.title}</Link>
            </h2>
            <p>{subject.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
