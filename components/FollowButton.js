"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export default function FollowButton({ slug, title }) {
  const savedSubjects = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("followedSubjects"),
    () => null
  );

  const parsedSubjects = savedSubjects ? JSON.parse(savedSubjects) : [];
  const followedSubjects = Array.isArray(parsedSubjects) ? parsedSubjects : [];

  const isFollowed = followedSubjects.some(
    (item) => item === slug || (item && item.slug === slug)
  );

  function handleToggle() {
    let updatedSubjects;
    if (isFollowed) {
      updatedSubjects = followedSubjects.filter(
        (item) => item !== slug && (!item || item.slug !== slug)
      );
    } else {
      updatedSubjects = [...followedSubjects, { slug, title }];
    }

    localStorage.setItem("followedSubjects", JSON.stringify(updatedSubjects));
    window.dispatchEvent(new Event("storage"));
  }

  return (
    <button type="button" onClick={handleToggle}>
      {isFollowed ? "Unfollow Subject" : "Follow Subject"}
    </button>
  );
}
