'use client';

import { useEffect, useState } from 'react';

const roles = ['Senior Fullstack Developer', 'React & Next.js Developer', 'Node.js API Developer', 'AWS Cloud Practitioner'];

const TYPE_MS = 80;
const DELETE_MS = 40;
const HOLD_MS = 2600;

/** Types through the roles. Decorative: the page heading holds the real job title for search engines and screen readers. */
export default function RoleTyper() {
  const [role, setRole] = useState(0);
  const [length, setLength] = useState(roles[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isComplete = !isDeleting && length === roles[role].length;
    const timer = setTimeout(() => {
      if (isComplete) setIsDeleting(true);
      else if (isDeleting && length === 0) {
        setIsDeleting(false);
        setRole((role + 1) % roles.length);
      } else setLength(length + (isDeleting ? -1 : 1));
    }, isComplete ? HOLD_MS : isDeleting ? DELETE_MS : TYPE_MS);
    return () => clearTimeout(timer);
  }, [role, length, isDeleting]);

  return (
    <span className="mt-3 flex h-[1.4em] items-center text-2xl font-bold whitespace-nowrap sm:text-4xl" aria-hidden="true">
      <span className="text-gradient role-glow">{roles[role].slice(0, length)}</span>
      <span className="caret" />
    </span>
  );
}
