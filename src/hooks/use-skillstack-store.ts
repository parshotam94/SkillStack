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
      title: "The Ultimate DSA Roadmap: Complete Sequential Track",
      content: "We have successfully integrated the full sequential DSA curriculum. This roadmap covers all patterns from Warmups to advanced Multi-threaded patterns and Dynamic Programming. Navigate via the 'Curated Tracks' section to start your journey.",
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
    { id: "2-0", topic: "02. Warmup", pattern: "Warmup", text: "Why warmup?", link: "" },
    { id: "2-1", topic: "02. Warmup", pattern: "Warmup", text: "Contains Duplicate (easy)", link: "https://leetcode.com/problems/contains-duplicate/" },
    { id: "2-2", topic: "02. Warmup", pattern: "Warmup", text: "Pangram (easy)", link: "https://leetcode.com/problems/check-if-the-sentence-is-pangram/" },
    { id: "2-3", topic: "02. Warmup", pattern: "Warmup", text: "Reverse Vowels (easy)", link: "https://leetcode.com/problems/reverse-vowels-of-a-string/" },
    { id: "2-4", topic: "02. Warmup", pattern: "Warmup", text: "Valid Palindrome (easy)", link: "https://leetcode.com/problems/valid-palindrome/" },
    { id: "2-5", topic: "02. Warmup", pattern: "Warmup", text: "Valid Anagram (easy)", link: "https://leetcode.com/problems/valid-anagram/" },
    { id: "2-6", topic: "02. Warmup", pattern: "Warmup", text: "Shortest Word Distance (easy)", link: "https://leetcode.com/problems/shortest-word-distance/" },
    { id: "2-7", topic: "02. Warmup", pattern: "Warmup", text: "Number of Good Pairs (easy)", link: "https://leetcode.com/problems/number-of-good-pairs/" },
    { id: "2-8", topic: "02. Warmup", pattern: "Warmup", text: "Sqrt (medium)", link: "https://leetcode.com/problems/sqrtx/" },

    // 3. Pattern: Two Pointers
    { id: "3-0", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Introduction to Two Pointers Pattern", link: "" },
    { id: "3-1", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Pair with Target Sum (easy)", link: "https://leetcode.com/problems/two-sum/" },
    { id: "3-2", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Find Non-Duplicate Number Instances (easy)", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
    { id: "3-3", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Squaring a Sorted Array (easy)", link: "https://leetcode.com/problems/squares-of-a-sorted-array/" },
    { id: "3-4", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Triplet Sum to Zero (medium)", link: "https://leetcode.com/problems/3sum/" },
    { id: "3-5", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Triplet Sum Close to Target (medium)", link: "https://leetcode.com/problems/3sum-closest/" },
    { id: "3-6", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Triplets with Smaller Sum (medium)", link: "https://leetcode.com/problems/3sum-smaller/" },
    { id: "3-7", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Dutch National Flag Problem (medium)", link: "https://leetcode.com/problems/sort-colors/" },
    { id: "3-8", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Problem Challenge 1: Quadruple Sum to Target (medium)", link: "https://leetcode.com/problems/4sum/" },
    { id: "3-9", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Problem Challenge 2: Comparing Strings containing Backspaces (medium)", link: "https://leetcode.com/problems/backspace-string-compare/" },
    { id: "3-10", topic: "03. Pattern: Two Pointers", pattern: "Two Pointers", text: "Problem Challenge 3: Minimum Window Sort (medium)", link: "https://leetcode.com/problems/shortest-unsorted-continuous-subarray/" },

    // 4. Pattern: Fast & Slow Pointers
    { id: "4-0", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Introduction to Fast & Slow Pointers Pattern", link: "" },
    { id: "4-1", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "LinkedList Cycle (easy)", link: "https://leetcode.com/problems/linked-list-cycle/" },
    { id: "4-2", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Middle of the LinkedList (easy)", link: "https://leetcode.com/problems/middle-of-the-linked-list/" },
    { id: "4-3", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Start of LinkedList Cycle (medium)", link: "https://leetcode.com/problems/linked-list-cycle-ii/" },
    { id: "4-4", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Happy Number (medium)", link: "https://leetcode.com/problems/happy-number/" },
    { id: "4-5", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Problem Challenge 1: Palindrome LinkedList (medium)", link: "https://leetcode.com/problems/palindrome-linked-list/" },
    { id: "4-6", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Problem Challenge 2: Rearrange a LinkedList (medium)", link: "https://leetcode.com/problems/reorder-list/" },
    { id: "4-7", topic: "04. Pattern: Fast & Slow Pointers", pattern: "Fast & Slow Pointers", text: "Problem Challenge 3: Cycle in a Circular Array (hard)", link: "https://leetcode.com/problems/circular-array-loop/" },

    // 5. Pattern: Sliding Window
    { id: "5-0", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Introduction to Sliding Window Pattern", link: "" },
    { id: "5-1", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Maximum Sum Subarray of Size K (easy)", link: "" },
    { id: "5-2", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Smallest Subarray With a Greater Sum (easy)", link: "https://leetcode.com/problems/minimum-size-subarray-sum/" },
    { id: "5-3", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Longest Substring with K Distinct Characters (medium)", link: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/" },
    { id: "5-4", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Fruits into Baskets (medium)", link: "https://leetcode.com/problems/fruit-into-baskets/" },
    { id: "5-5", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Longest Substring with Same Letters after Replacement (hard)", link: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
    { id: "5-6", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Longest Subarray with Ones after Replacement (hard)", link: "https://leetcode.com/problems/max-consecutive-ones-iii/" },
    { id: "5-7", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Problem Challenge 1: Permutation in a String (hard)", link: "https://leetcode.com/problems/permutation-in-string/" },
    { id: "5-8", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Problem Challenge 2: String Anagrams (hard)", link: "https://leetcode.com/problems/find-all-anagrams-in-a-string/" },
    { id: "5-9", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Problem Challenge 3: Smallest Window containing Substring (hard)", link: "https://leetcode.com/problems/minimum-window-substring/" },

    // 6. Pattern: Merge Intervals
    { id: "6-0", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Introduction to Merge Intervals Pattern", link: "" },
    { id: "6-1", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Merge Intervals (medium)", link: "https://leetcode.com/problems/merge-intervals/" },
    { id: "6-2", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Insert Interval (medium)", link: "https://leetcode.com/problems/insert-interval/" },
    { id: "6-3", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Intervals Intersection (medium)", link: "https://leetcode.com/problems/interval-list-intersections/" },

    // 7. Pattern: Cyclic Sort
    { id: "7-0", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Introduction to Cyclic Sort Pattern", link: "" },
    { id: "7-1", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Cyclic Sort (easy)", link: "" },
    { id: "7-2", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Find the Missing Number (easy)", link: "https://leetcode.com/problems/missing-number/" },

    // 8. Pattern: In-place Reversal of Linked List
    { id: "8-0", topic: "08. Pattern: In-place Reversal of Linked List", pattern: "LinkedList", text: "Introduction", link: "" },
    { id: "8-1", topic: "08. Pattern: In-place Reversal of Linked List", pattern: "LinkedList", text: "Reverse a LinkedList (easy)", link: "https://leetcode.com/problems/reverse-linked-list/" },

    // 9. Pattern: Stack
    { id: "9-0", topic: "09. Pattern: Stack", pattern: "Stack", text: "Introduction to Stack", link: "" },
    { id: "9-4", topic: "09. Pattern: Stack", pattern: "Stack", text: "Balanced Parentheses (easy)", link: "https://leetcode.com/problems/valid-parentheses/" },

    // 10. Pattern: Monotonic Stack
    { id: "10-0", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Introduction", link: "" },
    { id: "10-4", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Daily Temperatures (easy)", link: "https://leetcode.com/problems/daily-temperatures/" },

    // 11. Pattern: Hash Maps
    { id: "11-0", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Introduction to Hash Tables", link: "" },
    { id: "11-3", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "First Non-repeating Character (easy)", link: "https://leetcode.com/problems/first-unique-character-in-a-string/" },

    // 12. Level Order Traversal
    { id: "12-0", topic: "12. Level Order Traversal", pattern: "Traversal", text: "Introduction", link: "" },
    { id: "12-1", topic: "12. Level Order Traversal", pattern: "Traversal", text: "Reverse Level Order Traversal (easy)", link: "" },

    // 13. Tree BFS
    { id: "13-0", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Introduction", link: "" },
    { id: "13-1", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Binary Tree Level Order (easy)", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },

    // 14. Tree DFS
    { id: "14-0", topic: "14. Tree DFS", pattern: "Tree DFS", text: "Introduction", link: "" },
    { id: "14-1", topic: "14. Tree DFS", pattern: "Tree DFS", text: "Binary Tree Path Sum (easy)", link: "https://leetcode.com/problems/path-sum/" },

    // 15. Graphs
    { id: "15-0", topic: "15. Graphs", pattern: "Graphs", text: "Introduction", link: "" },
    { id: "15-5", topic: "15. Graphs", pattern: "Graphs", text: "Path Exists (easy)", link: "https://leetcode.com/problems/find-if-path-exists-in-graph/" },

    // 16. Island Pattern
    { id: "16-0", topic: "16. Island Pattern", pattern: "Island", text: "Introduction", link: "" },
    { id: "16-1", topic: "16. Island Pattern", pattern: "Island", text: "Number of Islands (easy)", link: "https://leetcode.com/problems/number-of-islands/" },

    // 17. Two Heaps
    { id: "17-0", topic: "17. Two Heaps", pattern: "Two Heaps", text: "Introduction", link: "" },
    { id: "17-1", topic: "17. Two Heaps", pattern: "Two Heaps", text: "Median of Stream (medium)", link: "https://leetcode.com/problems/find-median-from-data-stream/" },

    // 18. Subsets
    { id: "18-0", topic: "18. Subsets", pattern: "Subsets", text: "Introduction", link: "" },
    { id: "18-1", topic: "18. Subsets", pattern: "Subsets", text: "Subsets (easy)", link: "https://leetcode.com/problems/subsets/" },

    // 19. Modified Binary Search
    { id: "19-0", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Introduction", link: "" },
    { id: "19-1", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Order-agnostic Binary Search (easy)", link: "" },

    // 20. Bitwise XOR
    { id: "20-0", topic: "20. Bitwise XOR", pattern: "XOR", text: "Introduction", link: "" },
    { id: "20-1", topic: "20. Bitwise XOR", pattern: "XOR", text: "Single Number (easy)", link: "https://leetcode.com/problems/single-number/" },

    // 21. Top K Elements
    { id: "21-0", topic: "21. Top K Elements", pattern: "Top K", text: "Introduction", link: "" },
    { id: "21-1", topic: "21. Top K Elements", pattern: "Top K", text: "Top K Numbers", link: "" },

    // 22. K-way Merge
    { id: "22-0", topic: "22. Pattern: K-way Merge", pattern: "K-way Merge", text: "Introduction", link: "" },

    // 23. Greedy Algorithms
    { id: "23-0", topic: "23. Pattern: Greedy Algorithms", pattern: "Greedy", text: "Introduction", link: "" },

    // 24. 0/1 Knapsack
    { id: "24-0", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "Introduction", link: "" },

    // 25. Fibonacci Numbers
    { id: "25-0", topic: "25. Fibonacci Numbers (DP)", pattern: "DP", text: "Introduction", link: "" },

    // 26. Palindromic Subsequence
    { id: "26-0", topic: "26. Palindromic Subsequence (DP)", pattern: "DP", text: "Longest Palindromic Subsequence (medium)", link: "https://leetcode.com/problems/longest-palindromic-subsequence/" },

    // 27. Backtracking
    { id: "27-0", topic: "27. Pattern: Backtracking", pattern: "Backtracking", text: "Introduction", link: "" },

    // 28. Trie
    { id: "28-0", topic: "28. Pattern: Trie", pattern: "Trie", text: "Introduction", link: "" },

    // 29. Topological Sort
    { id: "29-0", topic: "29. Pattern: Topological Sort (Graph)", pattern: "Graph", text: "Introduction", link: "" },

    // 30. Union Find
    { id: "30-0", topic: "30. Pattern: Union Find", pattern: "Union Find", text: "Introduction", link: "" },

    // 31. Ordered Set
    { id: "31-0", topic: "31. Pattern: Ordered Set", pattern: "Ordered Set", text: "Introduction", link: "" },

    // 32. Prefix Sum
    { id: "32-0", topic: "32. Pattern: Prefix Sum", pattern: "Prefix Sum", text: "Introduction", link: "" },

    // 33. Multi-threaded
    { id: "33-0", topic: "33. Pattern: Multi-threaded", pattern: "Multi-threaded", text: "Introduction", link: "" },

    // 34. Miscellaneous
    { id: "34-1", topic: "34. Miscellaneous", pattern: "Misc", text: "Kth Smallest Number (hard)", link: "" },

    // 35. Revision
    { id: "35-1", topic: "35. Revision", pattern: "Revision", text: "Coding Patterns: A Cheat Sheet", link: "" },

    // 36. Test Your Knowledge (Easy)
    { id: "36-0", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Introduction", link: "" },
    { id: "36-1", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Two Sum (easy)", link: "https://leetcode.com/problems/two-sum/" },

    // 37. Test Your Knowledge (Medium)
    { id: "37-1", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Daily Temperatures (medium)", link: "" },

    // 38. Test Your Knowledge (Hard)
    { id: "38-1", topic: "38. Test Your Knowledge (Hard)", pattern: "Review", text: "Longest Valid Parentheses (hard)", link: "https://leetcode.com/problems/longest-valid-parentheses/" },

    // 39. Conclusions
    { id: "39-1", topic: "39. Conclusions", pattern: "Conclusion", text: "Where to Go from Here", link: "" },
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
        setState({
          ...parsed,
          blogs: DEFAULT_STATE.blogs, // Always keep master blog fresh
          questions: parsed.questions?.length > 0 ? parsed.questions : DEFAULT_STATE.questions,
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
    updateNote,
    deleteNote,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    toggleSolved,
    isLoaded,
  };
}
