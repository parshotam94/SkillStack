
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
      id: "master-curriculum",
      title: "The Ultimate DSA Roadmap: 39 Chapters & 500+ Lessons",
      content: "We have successfully integrated the complete curriculum. This roadmap covers everything from basic Warmups to advanced Multi-threaded patterns and Dynamic Programming. Use the 'Curated Tracks' sidebar to navigate the 39 steps of your journey.",
      author: "Technical Content Team",
      imageUrl: "https://picsum.photos/seed/roadmap/1200/600",
      createdAt: new Date().toISOString(),
    },
    {
      id: "learning-tips",
      title: "How to effectively use this DSA Sheet",
      content: "Don't just solve problems. Focus on the 'Patterns'. Each chapter starts with an introduction to the pattern. Once you master the pattern, solving the associated problems becomes much easier. Track your progress daily!",
      author: "Admin",
      imageUrl: "https://picsum.photos/seed/study/600/400",
      createdAt: new Date().toISOString(),
    },
  ],
  notes: [
    {
      id: "n1",
      title: "Note on Difficulty",
      content: "Easy, Medium, and Hard tags are based on standard platform ratings. Start with Warmups if you are a beginner.",
      createdAt: new Date().toISOString(),
    }
  ],
  questions: [
    // 1. Introduction
    { id: "1-1", topic: "01. Introduction", pattern: "Intro", text: "Who Should Take This Course? (easy)", link: "" },
    { id: "1-2", topic: "01. Introduction", pattern: "Intro", text: "Course Overview (easy)", link: "" },
    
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

    // 4. Pattern: Fast & Slow Pointers
    { id: "4-1", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "LinkedList Cycle (easy)", link: "https://leetcode.com/problems/linked-list-cycle/" },
    { id: "4-2", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Middle of the LinkedList (easy)", link: "https://leetcode.com/problems/middle-of-the-linked-list/" },
    { id: "4-3", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Start of LinkedList Cycle (medium)", link: "https://leetcode.com/problems/linked-list-cycle-ii/" },
    { id: "4-4", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Happy Number (medium)", link: "https://leetcode.com/problems/happy-number/" },
    { id: "4-5", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Palindrome LinkedList (medium)", link: "https://leetcode.com/problems/palindrome-linked-list/" },
    { id: "4-6", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Rearrange a LinkedList (medium)", link: "https://leetcode.com/problems/reorder-list/" },
    { id: "4-7", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Cycle in a Circular Array (hard)", link: "https://leetcode.com/problems/circular-array-loop/" },

    // 5. Pattern: Sliding Window
    { id: "5-1", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Maximum Sum Subarray of Size K (easy)", link: "" },
    { id: "5-2", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Smallest Subarray With a Greater Sum (easy)", link: "https://leetcode.com/problems/minimum-size-subarray-sum/" },
    { id: "5-3", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Longest Substring with K Distinct Characters (medium)", link: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/" },
    { id: "5-4", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Fruits into Baskets (medium)", link: "https://leetcode.com/problems/fruit-into-baskets/" },
    { id: "5-5", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Longest Substring with Same Letters after Replacement (hard)", link: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
    { id: "5-6", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Longest Subarray with Ones after Replacement (hard)", link: "https://leetcode.com/problems/max-consecutive-ones-iii/" },
    { id: "5-7", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Permutation in a String (hard)", link: "https://leetcode.com/problems/permutation-in-string/" },
    { id: "5-8", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "String Anagrams (hard)", link: "https://leetcode.com/problems/find-all-anagrams-in-a-string/" },
    { id: "5-9", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Smallest Window containing Substring (hard)", link: "https://leetcode.com/problems/minimum-window-substring/" },

    // 6. Pattern: Merge Intervals
    { id: "6-1", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Merge Intervals (medium)", link: "https://leetcode.com/problems/merge-intervals/" },
    { id: "6-2", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Insert Interval (medium)", link: "https://leetcode.com/problems/insert-interval/" },
    { id: "6-3", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Intervals Intersection (medium)", link: "https://leetcode.com/problems/interval-list-intersections/" },
    { id: "6-4", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Conflicting Appointments (medium)", link: "" },
    { id: "6-5", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Minimum Meeting Rooms (hard)", link: "https://leetcode.com/problems/meeting-rooms-ii/" },

    // 7. Pattern: Cyclic Sort
    { id: "7-1", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Cyclic Sort (easy)", link: "" },
    { id: "7-2", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Find the Missing Number (easy)", link: "https://leetcode.com/problems/missing-number/" },
    { id: "7-3", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Find all Missing Numbers (easy)", link: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/" },
    { id: "7-4", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Find the Duplicate Number (easy)", link: "https://leetcode.com/problems/find-the-duplicate-number/" },
    { id: "7-5", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Find all Duplicate Numbers (easy)", link: "https://leetcode.com/problems/find-all-duplicates-in-an-array/" },

    // 8. Pattern: In-place Reversal of a Linked List
    { id: "8-1", topic: "08. Pattern: In-place Reversal of a Linked List", pattern: "LinkedList", text: "Reverse a LinkedList (easy)", link: "https://leetcode.com/problems/reverse-linked-list/" },
    { id: "8-2", topic: "08. Pattern: In-place Reversal of a Linked List", pattern: "LinkedList", text: "Reverse a Sub-list (medium)", link: "https://leetcode.com/problems/reverse-linked-list-ii/" },
    { id: "8-3", topic: "08. Pattern: In-place Reversal of a Linked List", pattern: "LinkedList", text: "Reverse every K-element Sub-list (medium)", link: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },

    // 9. Pattern: Stacks
    { id: "9-1", topic: "09. Pattern: Stacks", pattern: "Stacks", text: "Problem 1: Balanced Parentheses (easy)", link: "https://leetcode.com/problems/valid-parentheses/" },
    { id: "9-2", topic: "09. Pattern: Stacks", pattern: "Stacks", text: "Problem 2: Reverse a String (easy)", link: "" },
    { id: "9-3", topic: "09. Pattern: Stacks", pattern: "Stacks", text: "Problem 3: Decimal to Binary Conversion (medium)", link: "" },
    { id: "9-4", topic: "09. Pattern: Stacks", pattern: "Stacks", text: "Problem 4: Next Greater Element (easy)", link: "https://leetcode.com/problems/next-greater-element-i/" },

    // 10. Pattern: Monotonic Stack
    { id: "10-1", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Remove Nodes From Linked List (easy)", link: "https://leetcode.com/problems/remove-nodes-from-linked-list/" },
    { id: "10-2", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Remove All Adjacent Duplicates In String (easy)", link: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/" },
    { id: "10-3", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Daily Temperatures (easy)", link: "https://leetcode.com/problems/daily-temperatures/" },

    // 11. Pattern: Hash Maps
    { id: "11-1", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "First Non-repeating Character (easy)", link: "https://leetcode.com/problems/first-unique-character-in-a-string/" },
    { id: "11-2", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Largest Unique Number (easy)", link: "https://leetcode.com/problems/largest-unique-number/" },
    { id: "11-3", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Maximum Number of Balloons (easy)", link: "https://leetcode.com/problems/maximum-number-of-balloons/" },

    // 15. Pattern: Graphs
    { id: "15-1", topic: "15. Pattern: Graphs", pattern: "Graphs", text: "Find if Path Exists in Graph (easy)", link: "https://leetcode.com/problems/find-if-path-exists-in-graph/" },
    { id: "15-2", topic: "15. Pattern: Graphs", pattern: "Graphs", text: "Number of Provinces (medium)", link: "https://leetcode.com/problems/number-of-provinces/" },
    { id: "15-3", topic: "15. Pattern: Graphs", pattern: "Graphs", text: "Find Eventual Safe States (medium)", link: "https://leetcode.com/problems/find-eventual-safe-states/" },

    // 24. Pattern: 0/1 Knapsack (Dynamic Programming)
    { id: "24-1", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "0/1 Knapsack (medium)", link: "" },
    { id: "24-2", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "Equal Subset Sum Partition (medium)", link: "https://leetcode.com/problems/partition-equal-subset-sum/" },
    { id: "24-3", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "Subset Sum (medium)", link: "" },

    // 25. Fibonacci Numbers
    { id: "25-1", topic: "25. Fibonacci Numbers (DP)", pattern: "DP", text: "Staircase (easy)", link: "https://leetcode.com/problems/climbing-stairs/" },
    { id: "25-2", topic: "25. Fibonacci Numbers (DP)", pattern: "DP", text: "House Thief (medium)", link: "https://leetcode.com/problems/house-robber/" },

    // 36. Test Your Knowledge (Easy)
    { id: "36-1", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Two Sum (easy)", link: "https://leetcode.com/problems/two-sum/" },
    { id: "36-2", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Valid Perfect Square (easy)", link: "https://leetcode.com/problems/valid-perfect-square/" },
    { id: "36-3", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Best Time to Buy and Sell (easy)", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
    { id: "36-4", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Valid Parentheses (easy)", link: "https://leetcode.com/problems/valid-parentheses/" },
    { id: "36-5", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Subtree of Another Tree (easy)", link: "https://leetcode.com/problems/subtree-of-another-tree/" },

    // 37. Test Your Knowledge (Medium)
    { id: "37-1", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Group Anagrams (medium)", link: "https://leetcode.com/problems/group-anagrams/" },
    { id: "37-2", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Decode String (medium)", link: "https://leetcode.com/problems/decode-string/" },
    { id: "37-3", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Product of Array Except Self (medium)", link: "https://leetcode.com/problems/product-of-array-except-self/" },
    { id: "37-4", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Maximum Product Subarray (medium)", link: "https://leetcode.com/problems/maximum-product-subarray/" },
    { id: "37-5", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Container With Most Water (medium)", link: "https://leetcode.com/problems/container-with-most-water/" },
    { id: "37-6", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Longest Consecutive Sequence (medium)", link: "https://leetcode.com/problems/longest-consecutive-sequence/" },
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
        // We always refresh questions if the saved ones are fewer than DEFAULT_STATE to ensure updates
        const mergedQuestions = parsed.questions?.length >= DEFAULT_STATE.questions.length 
          ? parsed.questions 
          : DEFAULT_STATE.questions;

        setState({
          ...parsed,
          blogs: DEFAULT_STATE.blogs, // Always keep master blog fresh
          questions: mergedQuestions,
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
