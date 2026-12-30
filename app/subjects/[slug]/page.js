import { Suspense } from "react";
import Link from "next/link";
import { subjects } from "../../../data/subjects";
import FollowButton from "../../../components/FollowButton";

export function generateStaticParams() {
  return subjects.map((subject) => ({
    slug: subject.slug,
  }));
}

async function SubjectContent({ params }) {
  const { slug } = await params;
  const subject = subjects.find((item) => item.slug === slug);

  if (!subject) {
    return (
      <section>
        <h1>Subject not found</h1>
        <p>The subject you are looking for does not exist.</p>
        <p>
          <Link href="/subjects">Back to Subjects</Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h1>{subject.title}</h1>
      <p>{subject.description}</p>
      <p>
        <FollowButton slug={subject.slug} title={subject.title} />
      </p>

      <hr />

      <h2>Topics</h2>
      {subject.topics.map((topic, index) => (
        <section key={index}>
          <h3>{topic.title}</h3>
          <p>{topic.content}</p>
        </section>
      ))}

      <hr />

      <p>
        <Link href="/subjects">Back to Subjects</Link>
      </p>
    </section>
  );
}

export default function SubjectDetailPage({ params }) {
  return (
    <main>
      <Suspense fallback={<p>Loading...</p>}>
        <SubjectContent params={params} />
      </Suspense>
    </main>
  );
}
