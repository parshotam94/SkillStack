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
      id: "curriculum-blog",
      title: "Grokking the Coding Interview: Full Syllabus",
      content: "Welcome to the ultimate guide to mastering coding patterns. This curriculum covers 39 chapters and over 500 lessons, ranging from basic warmups to advanced multi-threaded patterns and dynamic programming. Head over to the 'Curated Tracks' section to start marking your progress!",
      author: "Curriculum Team",
      imageUrl: "https://picsum.photos/seed/curriculum/1200/600",
      createdAt: new Date().toISOString(),
    },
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
    // Chapter 2: Warmup
    { id: "w1", topic: "Warmup", pattern: "Warmup", text: "Contains Duplicate (easy)", link: "https://leetcode.com/problems/contains-duplicate/" },
    { id: "w2", topic: "Warmup", pattern: "Warmup", text: "Pangram (easy)", link: "https://leetcode.com/problems/check-if-the-sentence-is-pangram/" },
    { id: "w3", topic: "Warmup", pattern: "Warmup", text: "Reverse Vowels (easy)", link: "https://leetcode.com/problems/reverse-vowels-of-a-string/" },
    { id: "w4", topic: "Warmup", pattern: "Warmup", text: "Valid Palindrome (easy)", link: "https://leetcode.com/problems/valid-palindrome/" },
    { id: "w5", topic: "Warmup", pattern: "Warmup", text: "Valid Anagram (easy)", link: "https://leetcode.com/problems/valid-anagram/" },
    { id: "w6", topic: "Warmup", pattern: "Warmup", text: "Shortest Word Distance (easy)", link: "https://leetcode.com/problems/shortest-word-distance/" },
    { id: "w7", topic: "Warmup", pattern: "Warmup", text: "Number of Good Pairs (easy)", link: "https://leetcode.com/problems/number-of-good-pairs/" },
    
    // Chapter 3: Two Pointers
    { id: "tp1", topic: "Two Pointers", pattern: "Two Pointers", text: "Pair with Target Sum (easy)", link: "https://leetcode.com/problems/two-sum/" },
    { id: "tp2", topic: "Two Pointers", pattern: "Two Pointers", text: "Find Non-Duplicate Number Instances (easy)", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
    { id: "tp3", topic: "Two Pointers", pattern: "Two Pointers", text: "Squaring a Sorted Array (easy)", link: "https://leetcode.com/problems/squares-of-a-sorted-array/" },
    { id: "tp4", topic: "Two Pointers", pattern: "Two Pointers", text: "Triplet Sum to Zero (medium)", link: "https://leetcode.com/problems/3sum/" },
    { id: "tp5", topic: "Two Pointers", pattern: "Two Pointers", text: "Dutch National Flag Problem (medium)", link: "https://leetcode.com/problems/sort-colors/" },

    // Chapter 4: Fast & Slow Pointers
    { id: "fs1", topic: "Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "LinkedList Cycle (easy)", link: "https://leetcode.com/problems/linked-list-cycle/" },
    { id: "fs2", topic: "Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Middle of the LinkedList (easy)", link: "https://leetcode.com/problems/middle-of-the-linked-list/" },
    { id: "fs3", topic: "Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Happy Number (medium)", link: "https://leetcode.com/problems/happy-number/" },

    // Chapter 5: Sliding Window
    { id: "sw1", topic: "Sliding Window", pattern: "Sliding Window", text: "Maximum Sum Subarray of Size K (easy)", link: "" },
    { id: "sw2", topic: "Sliding Window", pattern: "Sliding Window", text: "Smallest Subarray With a Greater Sum (easy)", link: "https://leetcode.com/problems/minimum-size-subarray-sum/" },
    { id: "sw3", topic: "Sliding Window", pattern: "Sliding Window", text: "Longest Substring with K Distinct Characters (medium)", link: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/" },

    // Chapter 6: Merge Intervals
    { id: "mi1", topic: "Merge Intervals", pattern: "Merge Intervals", text: "Merge Intervals (medium)", link: "https://leetcode.com/problems/merge-intervals/" },
    { id: "mi2", topic: "Merge Intervals", pattern: "Merge Intervals", text: "Insert Interval (medium)", link: "https://leetcode.com/problems/insert-interval/" },

    // Chapter 7: Cyclic Sort
    { id: "cs1", topic: "Cyclic Sort", pattern: "Cyclic Sort", text: "Cyclic Sort (easy)", link: "" },
    { id: "cs2", topic: "Cyclic Sort", pattern: "Cyclic Sort", text: "Find the Missing Number (easy)", link: "https://leetcode.com/problems/missing-number/" },

    // Chapter 9: Stacks
    { id: "st1", topic: "Stacks", pattern: "Stacks", text: "Problem 1: Balanced Parentheses (easy)", link: "https://leetcode.com/problems/valid-parentheses/" },
    { id: "st2", topic: "Stacks", pattern: "Stacks", text: "Problem 4: Next Greater Element (easy)", link: "https://leetcode.com/problems/next-greater-element-i/" },

    // Chapter 15: Graphs
    { id: "gr1", topic: "Graphs", pattern: "Graphs", text: "Find if Path Exists in Graph (easy)", link: "https://leetcode.com/problems/find-if-path-exists-in-graph/" },
    { id: "gr2", topic: "Graphs", pattern: "Graphs", text: "Number of Provinces (medium)", link: "https://leetcode.com/problems/number-of-provinces/" },

    // Dynamic Programming
    { id: "dp1", topic: "Dynamic Programming", pattern: "0/1 Knapsack", text: "0/1 Knapsack (medium)", link: "" },
    { id: "dp2", topic: "Dynamic Programming", pattern: "Fibonacci", text: "House Thief (medium)", link: "https://leetcode.com/problems/house-robber/" },
  ],
  solvedQuestions: [],
};

export function useSkillStackStore() {
  const [state, setState] = useState<StoreState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("skillstack_db");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge with DEFAULT_STATE to ensure new content is added if localStorage is old
        setState(prev => ({
          ...parsed,
          blogs: parsed.blogs.length > 0 ? parsed.blogs : DEFAULT_STATE.blogs,
          questions: parsed.questions.length > 0 ? parsed.questions : DEFAULT_STATE.questions,
        }));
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
