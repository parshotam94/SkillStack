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

export type ProblemNote = {
  id: string;
  questionId: string;
  content: string;
  updatedAt: string;
};

export type Question = {
  id: string;
  topic: string;
  pattern: string;
  text: string;
  link: string;
};

export type Collection = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
};

export type CollectionNote = {
  id: string;
  collectionId: string;
  title: string;
  content: string;
  createdAt: string;
};

export type StoreState = {
  blogs: Blog[];
  notes: Note[];
  questions: Question[];
  solvedQuestions: string[]; // Array of question IDs
  problemNotes: ProblemNote[];
  collections: Collection[];
  collectionNotes: CollectionNote[];
};

const DEFAULT_STATE: StoreState = {
  blogs: [
    {
      id: "master-curriculum",
      title: "The Ultimate DSA Roadmap: Complete Sequential Track",
      content: "We have successfully integrated the full sequential DSA curriculum. This roadmap covers all patterns from Warmups to advanced Multi-threaded patterns and Dynamic Programming.",
      author: "Technical Content Team",
      imageUrl: "https://picsum.photos/seed/roadmap/1200/600",
      createdAt: new Date().toISOString(),
    }
  ],
  notes: [
    {
      id: "n1",
      title: "How to use this sheet",
      content: "Focus on one pattern at a time. Mark the checkboxes as you complete each problem. Your progress is saved automatically in your browser.",
      createdAt: new Date().toISOString(),
    }
  ],
  questions: [
    // 2. Warmup
    { id: "2-1", topic: "02. Warmup", pattern: "Warmup", text: "Contains Duplicate (easy)", link: "https://leetcode.com/problems/contains-duplicate/" },
    { id: "2-2", topic: "02. Warmup", pattern: "Warmup", text: "Pangram (easy)", link: "https://leetcode.com/problems/check-if-the-sentence-is-pangram/" },
    { id: "2-3", topic: "02. Warmup", pattern: "Warmup", text: "Reverse Vowels (easy)", link: "https://leetcode.com/problems/reverse-vowels-of-a-string/" },
    { id: "2-4", topic: "02. Warmup", pattern: "Warmup", text: "Valid Palindrome (easy)", link: "https://leetcode.com/problems/valid-palindrome/" },
    { id: "2-5", topic: "02. Warmup", pattern: "Warmup", text: "Valid Anagram (easy)", link: "https://leetcode.com/problems/valid-anagram/" },
    { id: "2-6", topic: "02. Warmup", pattern: "Warmup", text: "Shortest Word Distance (easy)", link: "https://leetcode.com/problems/shortest-word-distance/" },
    { id: "2-7", topic: "02. Warmup", pattern: "Warmup", text: "Number of Good Pairs (easy)", link: "https://leetcode.com/problems/number-of-good-pairs/" },
    { id: "2-8", topic: "02. Warmup", pattern: "Warmup", text: "Sqrt (medium)", link: "https://leetcode.com/problems/sqrtx/" },
    // 3. Pattern: Two Pointers
    { id: "3-1", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Pair with Target Sum (easy)", link: "https://leetcode.com/problems/two-sum/" },
    { id: "3-2", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Find Non-Duplicate Number Instances (easy)", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
    { id: "3-3", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Squaring a Sorted Array (easy)", link: "https://leetcode.com/problems/squares-of-a-sorted-array/" },
    { id: "3-4", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Triplet Sum to Zero (medium)", link: "https://leetcode.com/problems/3sum/" },
    { id: "3-5", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Triplet Sum Close to Target (medium)", link: "https://leetcode.com/problems/3sum-closest/" },
    { id: "3-6", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Triplets with Smaller Sum (medium)", link: "https://leetcode.com/problems/3sum-smaller/" },
    { id: "3-7", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Dutch National Flag Problem (medium)", link: "https://leetcode.com/problems/sort-colors/" },
    { id: "3-8", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Quadruple Sum to Target (medium)", link: "https://leetcode.com/problems/4sum/" },
    { id: "3-9", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Comparing Strings containing Backspaces (medium)", link: "https://leetcode.com/problems/backspace-string-compare/" },
    { id: "3-10", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Minimum Window Sort (medium)", link: "https://leetcode.com/problems/shortest-unsorted-continuous-subarray/" },
  ],
  solvedQuestions: [],
  problemNotes: [],
  collections: [],
  collectionNotes: [],
};

export function useSkillStackStore() {
  const [state, setState] = useState<StoreState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("skillstack_db");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setState({
          ...DEFAULT_STATE,
          ...parsed,
          blogs: DEFAULT_STATE.blogs, 
          questions: parsed.questions?.length > 0 ? parsed.questions : DEFAULT_STATE.questions,
          problemNotes: parsed.problemNotes || [],
          collections: parsed.collections || [],
          collectionNotes: parsed.collectionNotes || [],
        });
      } catch (e) {
        setState(DEFAULT_STATE);
      }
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

  const updateNote = (id: string, updates: Partial<Omit<Note, "id" | "createdAt">>) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
    }));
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

  const updateQuestion = (id: string, updates: Partial<Omit<Question, "id">>) => {
    setState((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => (q.id === id ? { ...q, ...updates } : q)),
    }));
  };

  const deleteQuestion = (id: string) => {
    setState((prev) => ({ ...prev, questions: prev.questions.filter(q => q.id !== id) }));
  };

  const setProblemNote = (questionId: string, content: string) => {
    setState((prev) => {
      const existingIdx = prev.problemNotes.findIndex(n => n.questionId === questionId);
      const newNote: ProblemNote = {
        id: Math.random().toString(36).substr(2, 9),
        questionId,
        content,
        updatedAt: new Date().toISOString(),
      };
      
      if (content === "") {
        return {
          ...prev,
          problemNotes: prev.problemNotes.filter(n => n.questionId !== questionId)
        };
      }

      if (existingIdx > -1) {
        const updatedNotes = [...prev.problemNotes];
        updatedNotes[existingIdx] = newNote;
        return { ...prev, problemNotes: updatedNotes };
      }
      return { ...prev, problemNotes: [...prev.problemNotes, newNote] };
    });
  };

  const deleteProblemNote = (questionId: string) => {
    setState((prev) => ({
      ...prev,
      problemNotes: prev.problemNotes.filter(n => n.questionId !== questionId)
    }));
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

  const addCollection = (collection: Omit<Collection, "id" | "createdAt">) => {
    const newCollection: Collection = {
      ...collection,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, collections: [...prev.collections, newCollection] }));
  };

  const updateCollection = (id: string, updates: Partial<Omit<Collection, "id" | "createdAt">>) => {
    setState((prev) => ({
      ...prev,
      collections: prev.collections.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    }));
  };

  const deleteCollection = (id: string) => {
    setState((prev) => ({
      ...prev,
      collections: prev.collections.filter((c) => c.id !== id),
      collectionNotes: prev.collectionNotes.filter((n) => n.collectionId !== id),
    }));
  };

  const addCollectionNote = (note: Omit<CollectionNote, "id" | "createdAt">) => {
    const newNote: CollectionNote = {
      ...note,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, collectionNotes: [...prev.collectionNotes, newNote] }));
  };

  const updateCollectionNote = (id: string, updates: Partial<Omit<CollectionNote, "id" | "createdAt">>) => {
    setState((prev) => ({
      ...prev,
      collectionNotes: prev.collectionNotes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
    }));
  };

  const deleteCollectionNote = (id: string) => {
    setState((prev) => ({ ...prev, collectionNotes: prev.collectionNotes.filter((n) => n.id !== id) }));
  };

  return {
    ...state,
    addBlog,
    deleteBlog,
    addNote,
    updateNote,
    deleteNote,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    setProblemNote,
    deleteProblemNote,
    toggleSolved,
    addCollection,
    updateCollection,
    deleteCollection,
    addCollectionNote,
    updateCollectionNote,
    deleteCollectionNote,
    isLoaded,
  };
}
