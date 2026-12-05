"use client";

import { useAdmissionArticleAccess } from "@/components/AdmissionArticleAccess";

export default function AdmissionPostContent({
  date,
  title,
  html,
}: {
  date: string;
  title: string;
  html: string;
}) {
  const { unlocked } = useAdmissionArticleAccess();

  if (!unlocked) return null;

  return (
    <>
      <span className="exp-date">{date}</span>
      <h1>{title}</h1>
      <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
