"use client";

import { useState, useEffect } from "react";

export type Blog = {
  id: string;
  title: string;
  content: string;
  author: string;
  imageUrl?: string;
  createdAt: string;
};

export type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
};

export type Question = {
  id: string;
  topic: string;
  pattern: string;
  text: string;
  link: string;
};

export type StoreState = {
  blogs: Blog[];
  notes: Note[];
  questions: Question[];
  solvedQuestions: string[]; // Array of question IDs
};

const DEFAULT_STATE: StoreState = {
  blogs: [
    {
      id: "1",
      title: "Mastering Next.js 15",
      content: "Exploring the new App Router and Server Actions in depth...",
      author: "Admin",
      imageUrl: "https://picsum.photos/seed/nextjs/600/400",
      createdAt: new Date().toISOString(),
    },
  ],
  notes: [
    {
      id: "1",
      title: "Quick Tip: Server Components",
      content: "Remember to use client components only when you need hooks or event listeners.",
      createdAt: new Date().toISOString(),
    }
  ],
  questions: [
    {
      id: "q1",
      topic: "React Hooks",
      pattern: "State Management",
      text: "Explain the difference between useMemo and useCallback.",
      link: "https://react.dev/reference/react/useMemo",
    }
  ],
  solvedQuestions: [],
};

export function useSkillStackStore() {
  const [state, setState] = useState<StoreState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("skillstack_db");
    if (saved) {
      setState(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("skillstack_db", JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const addBlog = (blog: Omit<Blog, "id" | "createdAt">) => {
    const newBlog: Blog = {
      ...blog,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, blogs: [newBlog, ...prev.blogs] }));
  };

  const deleteBlog = (id: string) => {
    setState((prev) => ({ ...prev, blogs: prev.blogs.filter(b => b.id !== id) }));
  };

  const addNote = (note: Omit<Note, "id" | "createdAt">) => {
    const newNote: Note = {
      ...note,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, notes: [newNote, ...prev.notes] }));
  };

  const deleteNote = (id: string) => {
    setState((prev) => ({ ...prev, notes: prev.notes.filter(n => n.id !== id) }));
  };

  const addQuestion = (q: Omit<Question, "id">) => {
    const newQ: Question = {
      ...q,
      id: Math.random().toString(36).substr(2, 9),
    };
    setState((prev) => ({ ...prev, questions: [...prev.questions, newQ] }));
  };

  const deleteQuestion = (id: string) => {
    setState((prev) => ({ ...prev, questions: prev.questions.filter(q => q.id !== id) }));
  };

  const toggleSolved = (id: string) => {
    setState((prev) => {
      const isSolved = prev.solvedQuestions.includes(id);
      return {
        ...prev,
        solvedQuestions: isSolved
          ? prev.solvedQuestions.filter((qid) => qid !== id)
          : [...prev.solvedQuestions, id],
      };
    });
  };

  return {
    ...state,
    addBlog,
    deleteBlog,
    addNote,
    deleteNote,
    addQuestion,
    deleteQuestion,
    toggleSolved,
    isLoaded,
  };
}
