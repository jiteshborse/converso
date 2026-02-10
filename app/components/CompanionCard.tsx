"use client";

import Image from "next/image";
import { useNavigation } from "./NavigationProvider";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  addBookmark,
  deleteCompanion,
  removeBookmark,
} from "@/lib/actions/companion.actions";

interface CompanionCardProps {
  id: string;
  name: string;
  topic: string;
  subject: string;
  duration: number;
  color: string;
  bookmarked?: boolean;
  author: string;
  currentUserId?: string | null;
}

const CompanionCard = ({
  id,
  name,
  topic,
  subject,
  duration,
  color,
  bookmarked = false,
  author,
  currentUserId,
}: CompanionCardProps) => {
  const { navigate, isLoading } = useNavigation();
  const router = useRouter();
  const [isBookmarked, setIsBookmarked] = useState(bookmarked);
  const [isBookmarkLoading, setIsBookmarkLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const canDelete = Boolean(currentUserId && author === currentUserId);

  const handleLaunchLesson = () => {
    navigate(`/companions/${id}`);
  };

  const handleBookmarkToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBookmarkLoading(true);
    try {
      if (isBookmarked) {
        await removeBookmark(id);
      } else {
        await addBookmark(id);
      }
      setIsBookmarked(!isBookmarked);
    } catch (error) {
      console.error("Failed to toggle bookmark:", error);
    } finally {
      setIsBookmarkLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canDelete || isDeleting) return;
    const confirmed = window.confirm(
      "Delete this companion? This cannot be undone."
    );
    if (!confirmed) return;

    setIsDeleting(true);
    try {
      await deleteCompanion(id);
      router.refresh();
    } catch (error) {
      console.error("Failed to delete companion:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <article className="companion-card" style={{ backgroundColor: color }}>
      <div className="flex justify-between items-center">
        <div className="subject-badge">{subject}</div>
        <div className="flex items-center gap-2">
          {canDelete && (
            <button
              className="companion-delete disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleDelete}
              disabled={isDeleting}
              aria-label="Delete companion"
              title="Delete companion"
            >
              {isDeleting ? (
                <svg
                  className="animate-spin h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M9 3a1 1 0 0 0-1 1v1H5.5a1 1 0 1 0 0 2h.5v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7h.5a1 1 0 1 0 0-2H16V4a1 1 0 0 0-1-1H9zm1 2h4v0H10v0zm-1 5a1 1 0 1 1 2 0v7a1 1 0 1 1-2 0v-7zm6 0a1 1 0 1 1 2 0v7a1 1 0 1 1-2 0v-7z" />
                </svg>
              )}
              <span className="sr-only">
                {isDeleting ? "Deleting" : "Delete"}
              </span>
            </button>
          )}
          <button
            className="companion-bookmark disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleBookmarkToggle}
            disabled={isBookmarkLoading}
          >
            <Image
              src={
                isBookmarked
                  ? "/icons/bookmark-filled.svg"
                  : "/icons/bookmark.svg"
              }
              alt="bookmark"
              width={12.5}
              height={15}
            />
          </button>
        </div>
      </div>

      <h2 className="text-2xl font-bold">{name}</h2>
      <p className="text-sm">{topic}</p>
      <div className="flex items-center gap-2">
        <Image
          src="/icons/clock.svg"
          alt="duration"
          width={13.5}
          height={13.5}
        />
        <p className="text-sm">{duration} minutes</p>
      </div>

      <button
        onClick={handleLaunchLesson}
        disabled={isLoading}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Loading...
          </span>
        ) : (
          "Launch Lesson"
        )}
      </button>
    </article>
  );
};

export default CompanionCard;
