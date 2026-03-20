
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
    { id: "5-10", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Problem Challenge 4: Words Concatenation (hard)", link: "" },
    { id: "5-11", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Problem Challenge 5: Counting Subarrays with Product Less than a Target (hard)", link: "" },
    { id: "5-12", topic: "05. Pattern: Sliding Window", pattern: "Sliding Window", text: "Problem Challenge 6: Subarrays with Product Less than a Target (hard)", link: "" },

    // 6. Pattern: Merge Intervals
    { id: "6-0", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Introduction to Merge Intervals Pattern", link: "" },
    { id: "6-1", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Merge Intervals (medium)", link: "https://leetcode.com/problems/merge-intervals/" },
    { id: "6-2", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Insert Interval (medium)", link: "https://leetcode.com/problems/insert-interval/" },
    { id: "6-3", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Intervals Intersection (medium)", link: "https://leetcode.com/problems/interval-list-intersections/" },
    { id: "6-4", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Conflicting Appointments (medium)", link: "" },
    { id: "6-5", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Problem Challenge 1: Minimum Meeting Rooms (hard)", link: "https://leetcode.com/problems/meeting-rooms-ii/" },
    { id: "6-6", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Problem Challenge 2: Maximum CPU Load (hard)", link: "" },
    { id: "6-7", topic: "06. Pattern: Merge Intervals", pattern: "Merge Intervals", text: "Problem Challenge 3: Employee Free Time (hard)", link: "" },

    // 7. Pattern: Cyclic Sort
    { id: "7-0", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Introduction to Cyclic Sort Pattern", link: "" },
    { id: "7-1", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Cyclic Sort (easy)", link: "" },
    { id: "7-2", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Find the Missing Number (easy)", link: "https://leetcode.com/problems/missing-number/" },
    { id: "7-3", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Find all Missing Numbers (easy)", link: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/" },
    { id: "7-4", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Find the Duplicate Number (easy)", link: "https://leetcode.com/problems/find-the-duplicate-number/" },
    { id: "7-5", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Find all Duplicate Numbers (easy)", link: "https://leetcode.com/problems/find-all-duplicates-in-an-array/" },
    { id: "7-6", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Problem Challenge 1: Find the Corrupt Pair (easy)", link: "" },
    { id: "7-7", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Problem Challenge 2: Find the Smallest Missing Positive Number (medium)", link: "" },
    { id: "7-8", topic: "07. Pattern: Cyclic Sort", pattern: "Cyclic Sort", text: "Problem Challenge 3: Find the First K Missing Positive Numbers (hard)", link: "" },

    // 8. Pattern: In-place Reversal of Linked List
    { id: "8-0", topic: "08. Pattern: In-place Reversal of Linked List", pattern: "LinkedList", text: "Introduction", link: "" },
    { id: "8-1", topic: "08. Pattern: In-place Reversal of Linked List", pattern: "LinkedList", text: "Reverse a LinkedList (easy)", link: "https://leetcode.com/problems/reverse-linked-list/" },
    { id: "8-2", topic: "08. Pattern: In-place Reversal of Linked List", pattern: "LinkedList", text: "Reverse a Sub-list (medium)", link: "https://leetcode.com/problems/reverse-linked-list-ii/" },
    { id: "8-3", topic: "08. Pattern: In-place Reversal of Linked List", pattern: "LinkedList", text: "Reverse every K-element Sub-list (medium)", link: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },
    { id: "8-4", topic: "08. Pattern: In-place Reversal of Linked List", pattern: "LinkedList", text: "Problem Challenge 1: Reverse alternating K-element Sub-list (medium)", link: "" },
    { id: "8-5", topic: "08. Pattern: In-place Reversal of Linked List", pattern: "LinkedList", text: "Problem Challenge 2: Rotate a LinkedList (medium)", link: "" },

    // 9. Pattern: Stack
    { id: "9-0", topic: "09. Pattern: Stack", pattern: "Stack", text: "Introduction to Stack", link: "" },
    { id: "9-1", topic: "09. Pattern: Stack", pattern: "Stack", text: "Implementing Stack Data Structure", link: "" },
    { id: "9-2", topic: "09. Pattern: Stack", pattern: "Stack", text: "Using Built-in Stack", link: "" },
    { id: "9-3", topic: "09. Pattern: Stack", pattern: "Stack", text: "Applications of Stack", link: "" },
    { id: "9-4", topic: "09. Pattern: Stack", pattern: "Stack", text: "Balanced Parentheses (easy)", link: "https://leetcode.com/problems/valid-parentheses/" },
    { id: "9-5", topic: "09. Pattern: Stack", pattern: "Stack", text: "Reverse a String (easy)", link: "" },
    { id: "9-6", topic: "09. Pattern: Stack", pattern: "Stack", text: "Decimal to Binary Conversion (medium)", link: "" },
    { id: "9-7", topic: "09. Pattern: Stack", pattern: "Stack", text: "Next Greater Element (easy)", link: "https://leetcode.com/problems/next-greater-element-i/" },
    { id: "9-8", topic: "09. Pattern: Stack", pattern: "Stack", text: "Sorting a Stack (easy)", link: "" },
    { id: "9-9", topic: "09. Pattern: Stack", pattern: "Stack", text: "Simplify Path (medium)", link: "https://leetcode.com/problems/simplify-path/" },

    // 10. Pattern: Monotonic Stack
    { id: "10-0", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Introduction", link: "" },
    { id: "10-1", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Remove Nodes From Linked List (easy)", link: "https://leetcode.com/problems/remove-nodes-from-linked-list/" },
    { id: "10-2", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Remove All Adjacent Duplicates In String (easy)", link: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/" },
    { id: "10-3", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Next Greater Element (easy)", link: "" },
    { id: "10-4", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Daily Temperatures (easy)", link: "https://leetcode.com/problems/daily-temperatures/" },
    { id: "10-5", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Remove All Adjacent Duplicates in String II (medium)", link: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/" },
    { id: "10-6", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Sum of Subarray Minimums (medium)", link: "https://leetcode.com/problems/sum-of-subarray-minimums/" },
    { id: "10-7", topic: "10. Pattern: Monotonic Stack", pattern: "Monotonic Stack", text: "Remove K Digits (hard)", link: "https://leetcode.com/problems/remove-k-digits/" },

    // 11. Pattern: Hash Maps
    { id: "11-0", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Introduction to Hash Tables", link: "" },
    { id: "11-1", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Hashing, Collisions, Overflow, Resizing", link: "" },
    { id: "11-2", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Using Hashtable in Languages", link: "" },
    { id: "11-3", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "First Non-repeating Character (easy)", link: "https://leetcode.com/problems/first-unique-character-in-a-string/" },
    { id: "11-4", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Largest Unique Number (easy)", link: "https://leetcode.com/problems/largest-unique-number/" },
    { id: "11-5", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Maximum Number of Balloons (easy)", link: "https://leetcode.com/problems/maximum-number-of-balloons/" },
    { id: "11-6", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Longest Palindrome (easy)", link: "https://leetcode.com/problems/longest-palindrome/" },
    { id: "11-7", topic: "11. Pattern: Hash Maps", pattern: "Hash Maps", text: "Ransom Note (easy)", link: "https://leetcode.com/problems/ransom-note/" },

    // 12. Level Order Traversal
    { id: "12-0", topic: "12. Level Order Traversal", pattern: "Traversal", text: "Introduction", link: "" },
    { id: "12-1", topic: "12. Level Order Traversal", pattern: "Traversal", text: "Reverse Level Order Traversal (easy)", link: "" },
    { id: "12-2", topic: "12. Level Order Traversal", pattern: "Traversal", text: "Find Largest Value in Each Row (medium)", link: "https://leetcode.com/problems/find-largest-value-in-each-tree-row/" },
    { id: "12-3", topic: "12. Level Order Traversal", pattern: "Traversal", text: "Maximum Width of Binary Tree (medium)", link: "https://leetcode.com/problems/maximum-width-of-binary-tree/" },
    { id: "12-4", topic: "12. Level Order Traversal", pattern: "Traversal", text: "Maximum Level Sum (medium)", link: "https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/" },
    { id: "12-5", topic: "12. Level Order Traversal", pattern: "Traversal", text: "Zigzag Traversal (medium)", link: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/" },
    { id: "12-6", topic: "12. Level Order Traversal", pattern: "Traversal", text: "Even Odd Tree (medium)", link: "https://leetcode.com/problems/even-odd-tree/" },
    { id: "12-7", topic: "12. Level Order Traversal", pattern: "Traversal", text: "N-ary Tree Level Order Traversal (hard)", link: "https://leetcode.com/problems/n-ary-tree-level-order-traversal/" },

    // 13. Tree BFS
    { id: "13-0", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Introduction", link: "" },
    { id: "13-1", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Binary Tree Level Order (easy)", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
    { id: "13-2", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Reverse Level Order (easy)", link: "https://leetcode.com/problems/binary-tree-level-order-traversal-ii/" },
    { id: "13-3", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Zigzag Traversal (medium)", link: "" },
    { id: "13-4", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Level Averages (easy)", link: "https://leetcode.com/problems/average-of-levels-in-binary-tree/" },
    { id: "13-5", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Minimum Depth (easy)", link: "https://leetcode.com/problems/minimum-depth-of-binary-tree/" },
    { id: "13-6", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Level Order Successor (easy)", link: "" },
    { id: "13-7", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Connect Level Order Siblings (medium)", link: "" },
    { id: "13-8", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Problem: Connect All Siblings (medium)", link: "" },
    { id: "13-9", topic: "13. Tree BFS", pattern: "Tree BFS", text: "Problem: Right View (easy)", link: "https://leetcode.com/problems/binary-tree-right-side-view/" },

    // 14. Tree DFS
    { id: "14-0", topic: "14. Tree DFS", pattern: "Tree DFS", text: "Introduction", link: "" },
    { id: "14-1", topic: "14. Tree DFS", pattern: "Tree DFS", text: "Binary Tree Path Sum (easy)", link: "https://leetcode.com/problems/path-sum/" },
    { id: "14-2", topic: "14. Tree DFS", pattern: "Tree DFS", text: "All Paths for a Sum (medium)", link: "https://leetcode.com/problems/path-sum-ii/" },
    { id: "14-3", topic: "14. Tree DFS", pattern: "Tree DFS", text: "Sum of Path Numbers (medium)", link: "https://leetcode.com/problems/sum-root-to-leaf-numbers/" },
    { id: "14-4", topic: "14. Tree DFS", pattern: "Tree DFS", text: "Path With Given Sequence (medium)", link: "" },
    { id: "14-5", topic: "14. Tree DFS", pattern: "Tree DFS", text: "Count Paths for a Sum (medium)", link: "https://leetcode.com/problems/path-sum-iii/" },
    { id: "14-6", topic: "14. Tree DFS", pattern: "Tree DFS", text: "Problem: Tree Diameter (medium)", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
    { id: "14-7", topic: "14. Tree DFS", pattern: "Tree DFS", text: "Problem: Max Path Sum (hard)", link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },

    // 15. Graphs
    { id: "15-0", topic: "15. Graphs", pattern: "Graphs", text: "Introduction", link: "" },
    { id: "15-1", topic: "15. Graphs", pattern: "Graphs", text: "Types of Graph", link: "" },
    { id: "15-2", topic: "15. Graphs", pattern: "Graphs", text: "Graph Representation", link: "" },
    { id: "15-3", topic: "15. Graphs", pattern: "Graphs", text: "DFS", link: "" },
    { id: "15-4", topic: "15. Graphs", pattern: "Graphs", text: "BFS", link: "" },
    { id: "15-5", topic: "15. Graphs", pattern: "Graphs", text: "Path Exists (easy)", link: "https://leetcode.com/problems/find-if-path-exists-in-graph/" },
    { id: "15-6", topic: "15. Graphs", pattern: "Graphs", text: "Number of Provinces (medium)", link: "https://leetcode.com/problems/number-of-provinces/" },
    { id: "15-7", topic: "15. Graphs", pattern: "Graphs", text: "Eventual Safe States (medium)", link: "https://leetcode.com/problems/find-eventual-safe-states/" },
    { id: "15-8", topic: "15. Graphs", pattern: "Graphs", text: "Minimum Vertices (medium)", link: "https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/" },
    { id: "15-9", topic: "15. Graphs", pattern: "Graphs", text: "Bus Routes (hard)", link: "https://leetcode.com/problems/bus-routes/" },

    // 16. Island Pattern
    { id: "16-0", topic: "16. Island Pattern", pattern: "Island", text: "Introduction", link: "" },
    { id: "16-1", topic: "16. Island Pattern", pattern: "Island", text: "Number of Islands (easy)", link: "https://leetcode.com/problems/number-of-islands/" },
    { id: "16-2", topic: "16. Island Pattern", pattern: "Island", text: "Biggest Island (easy)", link: "https://leetcode.com/problems/max-area-of-island/" },
    { id: "16-3", topic: "16. Island Pattern", pattern: "Island", text: "Flood Fill (easy)", link: "https://leetcode.com/problems/flood-fill/" },
    { id: "16-4", topic: "16. Island Pattern", pattern: "Island", text: "Closed Islands (easy)", link: "https://leetcode.com/problems/number-of-closed-islands/" },
    { id: "16-5", topic: "16. Island Pattern", pattern: "Island", text: "Challenge 1 (easy)", link: "" },
    { id: "16-6", topic: "16. Island Pattern", pattern: "Island", text: "Challenge 2 (medium)", link: "" },
    { id: "16-7", topic: "16. Island Pattern", pattern: "Island", text: "Challenge 3 (medium)", link: "" },

    // 17. Two Heaps
    { id: "17-0", topic: "17. Two Heaps", pattern: "Two Heaps", text: "Introduction", link: "" },
    { id: "17-1", topic: "17. Two Heaps", pattern: "Two Heaps", text: "Median of Stream (medium)", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
    { id: "17-2", topic: "17. Two Heaps", pattern: "Two Heaps", text: "Sliding Window Median (hard)", link: "https://leetcode.com/problems/sliding-window-median/" },
    { id: "17-3", topic: "17. Two Heaps", pattern: "Two Heaps", text: "Maximize Capital (hard)", link: "https://leetcode.com/problems/ipo/" },
    { id: "17-4", topic: "17. Two Heaps", pattern: "Two Heaps", text: "Next Interval (hard)", link: "https://leetcode.com/problems/find-right-interval/" },

    // 18. Subsets
    { id: "18-0", topic: "18. Subsets", pattern: "Subsets", text: "Introduction", link: "" },
    { id: "18-1", topic: "18. Subsets", pattern: "Subsets", text: "Subsets (easy)", link: "https://leetcode.com/problems/subsets/" },
    { id: "18-2", topic: "18. Subsets", pattern: "Subsets", text: "Subsets with Duplicates (easy)", link: "https://leetcode.com/problems/subsets-ii/" },
    { id: "18-3", topic: "18. Subsets", pattern: "Subsets", text: "Permutations (medium)", link: "https://leetcode.com/problems/permutations/" },
    { id: "18-4", topic: "18. Subsets", pattern: "Subsets", text: "String Case Permutations (medium)", link: "https://leetcode.com/problems/letter-case-permutation/" },
    { id: "18-5", topic: "18. Subsets", pattern: "Subsets", text: "Balanced Parentheses (hard)", link: "https://leetcode.com/problems/generate-parentheses/" },
    { id: "18-6", topic: "18. Subsets", pattern: "Subsets", text: "Generalized Abbreviations (hard)", link: "" },
    { id: "18-7", topic: "18. Subsets", pattern: "Subsets", text: "Evaluate Expression (hard)", link: "https://leetcode.com/problems/different-ways-to-add-parentheses/" },
    { id: "18-8", topic: "18. Subsets", pattern: "Subsets", text: "Unique BST (hard)", link: "https://leetcode.com/problems/unique-binary-search-trees-ii/" },
    { id: "18-9", topic: "18. Subsets", pattern: "Subsets", text: "Count Unique BST (hard)", link: "https://leetcode.com/problems/unique-binary-search-trees/" },

    // 19. Modified Binary Search
    { id: "19-0", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Introduction", link: "" },
    { id: "19-1", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Order-agnostic Binary Search (easy)", link: "" },
    { id: "19-2", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Ceiling of Number (medium)", link: "" },
    { id: "19-3", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Next Letter (medium)", link: "https://leetcode.com/problems/find-smallest-letter-greater-than-target/" },
    { id: "19-4", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Number Range (medium)", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
    { id: "19-5", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Infinite Array Search (medium)", link: "" },
    { id: "19-6", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Minimum Difference Element (medium)", link: "" },
    { id: "19-7", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Bitonic Array Maximum (easy)", link: "" },
    { id: "19-8", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Search Bitonic Array (medium)", link: "" },
    { id: "19-9", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Search Rotated Array (medium)", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
    { id: "19-10", topic: "19. Modified Binary Search", pattern: "Binary Search", text: "Rotation Count (medium)", link: "" },

    // 20. Bitwise XOR
    { id: "20-0", topic: "20. Bitwise XOR", pattern: "XOR", text: "Introduction", link: "" },
    { id: "20-1", topic: "20. Bitwise XOR", pattern: "XOR", text: "Single Number (easy)", link: "https://leetcode.com/problems/single-number/" },
    { id: "20-2", topic: "20. Bitwise XOR", pattern: "XOR", text: "Two Single Numbers (medium)", link: "https://leetcode.com/problems/single-number-iii/" },
    { id: "20-3", topic: "20. Bitwise XOR", pattern: "XOR", text: "Complement (medium)", link: "https://leetcode.com/problems/complement-of-base-10-integer/" },
    { id: "20-4", topic: "20. Bitwise XOR", pattern: "XOR", text: "Flip and Invert Image (hard)", link: "https://leetcode.com/problems/flipping-an-image/" },

    // 21. Top K Elements
    { id: "21-0", topic: "21. Top K Elements", pattern: "Top K", text: "Introduction", link: "" },
    { id: "21-1", topic: "21. Top K Elements", pattern: "Top K", text: "Top K Numbers (easy)", link: "" },
    { id: "21-2", topic: "21. Top K Elements", pattern: "Top K", text: "Kth Smallest (easy)", link: "" },
    { id: "21-3", topic: "21. Top K Elements", pattern: "Top K", text: "Closest Points (easy)", link: "https://leetcode.com/problems/k-closest-points-to-origin/" },
    { id: "21-4", topic: "21. Top K Elements", pattern: "Top K", text: "Connect Ropes (easy)", link: "" },
    { id: "21-5", topic: "21. Top K Elements", pattern: "Top K", text: "Top K Frequent (medium)", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
    { id: "21-6", topic: "21. Top K Elements", pattern: "Top K", text: "Frequency Sort (medium)", link: "https://leetcode.com/problems/sort-characters-by-frequency/" },
    { id: "21-7", topic: "21. Top K Elements", pattern: "Top K", text: "Kth Largest Stream (medium)", link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },
    { id: "21-8", topic: "21. Top K Elements", pattern: "Top K", text: "Closest Numbers (medium)", link: "https://leetcode.com/problems/find-k-closest-elements/" },
    { id: "21-9", topic: "21. Top K Elements", pattern: "Top K", text: "Max Distinct (medium)", link: "" },
    { id: "21-10", topic: "21. Top K Elements", pattern: "Top K", text: "Sum of Elements (medium)", link: "" },
    { id: "21-11", topic: "21. Top K Elements", pattern: "Top K", text: "Rearrange String (hard)", link: "https://leetcode.com/problems/reorganize-string/" },
    { id: "21-12", topic: "21. Top K Elements", pattern: "Top K", text: "Rearrange K Distance (hard)", link: "" },
    { id: "21-13", topic: "21. Top K Elements", pattern: "Top K", text: "Scheduling Tasks (hard)", link: "https://leetcode.com/problems/task-scheduler/" },
    { id: "21-14", topic: "21. Top K Elements", pattern: "Top K", text: "Frequency Stack (hard)", link: "https://leetcode.com/problems/maximum-frequency-stack/" },

    // 22. K-way Merge
    { id: "22-0", topic: "22. Pattern: K-way Merge", pattern: "K-way Merge", text: "Introduction", link: "" },
    { id: "22-1", topic: "22. Pattern: K-way Merge", pattern: "K-way Merge", text: "Merge K Sorted Lists (medium)", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
    { id: "22-2", topic: "22. Pattern: K-way Merge", pattern: "K-way Merge", text: "Kth Smallest Number in M Sorted Lists (medium)", link: "" },
    { id: "22-3", topic: "22. Pattern: K-way Merge", pattern: "K-way Merge", text: "Kth Smallest Number in a Sorted Matrix (hard)", link: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/" },
    { id: "22-4", topic: "22. Pattern: K-way Merge", pattern: "K-way Merge", text: "Smallest Number Range (hard)", link: "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/" },
    { id: "22-5", topic: "22. Pattern: K-way Merge", pattern: "K-way Merge", text: "Problem Challenge 1: K Pairs with Largest Sums (hard)", link: "" },

    // 23. Greedy Algorithms
    { id: "23-0", topic: "23. Pattern: Greedy Algorithms", pattern: "Greedy", text: "Introduction", link: "" },
    { id: "23-1", topic: "23. Pattern: Greedy Algorithms", pattern: "Greedy", text: "Valid Palindrome II (easy)", link: "https://leetcode.com/problems/valid-palindrome-ii/" },
    { id: "23-2", topic: "23. Pattern: Greedy Algorithms", pattern: "Greedy", text: "Maximum Length of Pair Chain (medium)", link: "https://leetcode.com/problems/maximum-length-of-pair-chain/" },
    { id: "23-3", topic: "23. Pattern: Greedy Algorithms", pattern: "Greedy", text: "Minimum Add to Make Parentheses Valid (medium)", link: "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/" },
    { id: "23-4", topic: "23. Pattern: Greedy Algorithms", pattern: "Greedy", text: "Remove Duplicate Letters (medium)", link: "https://leetcode.com/problems/remove-duplicate-letters/" },
    { id: "23-5", topic: "23. Pattern: Greedy Algorithms", pattern: "Greedy", text: "Largest Palindromic Number (medium)", link: "https://leetcode.com/problems/largest-palindromic-number/" },
    { id: "23-6", topic: "23. Pattern: Greedy Algorithms", pattern: "Greedy", text: "Removing Minimum and Maximum From Array (medium)", link: "https://leetcode.com/problems/removing-minimum-and-maximum-from-array/" },

    // 24. 0/1 Knapsack
    { id: "24-0", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "Introduction", link: "" },
    { id: "24-1", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "0/1 Knapsack (medium)", link: "" },
    { id: "24-2", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "Equal Subset Sum Partition (medium)", link: "https://leetcode.com/problems/partition-equal-subset-sum/" },
    { id: "24-3", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "Subset Sum (medium)", link: "" },
    { id: "24-4", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "Minimum Subset Sum Difference (hard)", link: "" },
    { id: "24-5", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "Problem Challenge 1: Count of Subset Sum (hard)", link: "" },
    { id: "24-6", topic: "24. Pattern: 0/1 Knapsack (DP)", pattern: "DP", text: "Problem Challenge 2: Target Sum (hard)", link: "https://leetcode.com/problems/target-sum/" },

    // 25. Fibonacci Numbers
    { id: "25-0", topic: "25. Fibonacci Numbers (DP)", pattern: "DP", text: "Introduction", link: "" },
    { id: "25-1", topic: "25. Fibonacci Numbers (DP)", pattern: "DP", text: "Staircase (easy)", link: "https://leetcode.com/problems/climbing-stairs/" },
    { id: "25-2", topic: "25. Fibonacci Numbers (DP)", pattern: "DP", text: "Number factors (medium)", link: "" },
    { id: "25-3", topic: "25. Fibonacci Numbers (DP)", pattern: "DP", text: "Minimum jumps to reach the end (medium)", link: "" },
    { id: "25-4", topic: "25. Fibonacci Numbers (DP)", pattern: "DP", text: "Minimum jumps with fee (medium)", link: "" },
    { id: "25-5", topic: "25. Fibonacci Numbers (DP)", pattern: "DP", text: "House thief (medium)", link: "https://leetcode.com/problems/house-robber/" },

    // 26. Palindromic Subsequence
    { id: "26-0", topic: "26. Palindromic Subsequence (DP)", pattern: "DP", text: "Longest Palindromic Subsequence (medium)", link: "https://leetcode.com/problems/longest-palindromic-subsequence/" },
    { id: "26-1", topic: "26. Palindromic Subsequence (DP)", pattern: "DP", text: "Longest Palindromic Substring (medium)", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
    { id: "26-2", topic: "26. Palindromic Subsequence (DP)", pattern: "DP", text: "Count of Palindromic Substrings (medium)", link: "https://leetcode.com/problems/palindromic-substrings/" },
    { id: "26-3", topic: "26. Palindromic Subsequence (DP)", pattern: "DP", text: "Minimum Deletions in a String to make it a Palindrome (medium)", link: "" },
    { id: "26-4", topic: "26. Palindromic Subsequence (DP)", pattern: "DP", text: "Palindromic Partitioning (hard)", link: "https://leetcode.com/problems/palindrome-partitioning-ii/" },

    // 27. Backtracking
    { id: "27-0", topic: "27. Pattern: Backtracking", pattern: "Backtracking", text: "Introduction", link: "" },
    { id: "27-1", topic: "27. Pattern: Backtracking", pattern: "Backtracking", text: "Combination Sum (medium)", link: "https://leetcode.com/problems/combination-sum/" },
    { id: "27-2", topic: "27. Pattern: Backtracking", pattern: "Backtracking", text: "Word Search (medium)", link: "https://leetcode.com/problems/word-search/" },
    { id: "27-3", topic: "27. Pattern: Backtracking", pattern: "Backtracking", text: "Factor Combinations (medium)", link: "" },
    { id: "27-4", topic: "27. Pattern: Backtracking", pattern: "Backtracking", text: "Split a String Into the Max Number of Unique Substrings (medium)", link: "https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/" },
    { id: "27-5", topic: "27. Pattern: Backtracking", pattern: "Backtracking", text: "Sudoku Solver (hard)", link: "https://leetcode.com/problems/sudoku-solver/" },

    // 28. Trie
    { id: "28-0", topic: "28. Pattern: Trie", pattern: "Trie", text: "Introduction", link: "" },
    { id: "28-1", topic: "28. Pattern: Trie", pattern: "Trie", text: "Implement Trie (Prefix Tree) (medium)", link: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
    { id: "28-2", topic: "28. Pattern: Trie", pattern: "Trie", text: "Index Pairs of a String (easy)", link: "" },
    { id: "28-3", topic: "28. Pattern: Trie", pattern: "Trie", text: "Design Add and Search Words Data Structure (medium)", link: "https://leetcode.com/problems/design-add-and-search-words-data-structure/" },
    { id: "28-4", topic: "28. Pattern: Trie", pattern: "Trie", text: "Extra Characters in a String (medium)", link: "https://leetcode.com/problems/extra-characters-in-a-string/" },
    { id: "28-5", topic: "28. Pattern: Trie", pattern: "Trie", text: "Search Suggestions System (medium)", link: "https://leetcode.com/problems/search-suggestions-system/" },

    // 29. Topological Sort
    { id: "29-0", topic: "29. Pattern: Topological Sort (Graph)", pattern: "Graph", text: "Introduction", link: "" },
    { id: "29-1", topic: "29. Pattern: Topological Sort (Graph)", pattern: "Graph", text: "Topological Sort (medium)", link: "" },
    { id: "29-2", topic: "29. Pattern: Topological Sort (Graph)", pattern: "Graph", text: "Tasks Scheduling (medium)", link: "https://leetcode.com/problems/course-schedule/" },
    { id: "29-3", topic: "29. Pattern: Topological Sort (Graph)", pattern: "Graph", text: "Tasks Scheduling Order (medium)", link: "https://leetcode.com/problems/course-schedule-ii/" },
    { id: "29-4", topic: "29. Topological Sort (Graph)", pattern: "Graph", text: "All Tasks Scheduling Orders (hard)", link: "" },
    { id: "29-5", topic: "29. Topological Sort (Graph)", pattern: "Graph", text: "Alien Dictionary (hard)", link: "" },
    { id: "29-6", topic: "29. Topological Sort (Graph)", pattern: "Graph", text: "Problem Challenge 1: Reconstructing a Sequence (hard)", link: "" },
    { id: "29-7", topic: "29. Topological Sort (Graph)", pattern: "Graph", text: "Problem Challenge 2: Minimum Height Trees (hard)", link: "https://leetcode.com/problems/minimum-height-trees/" },

    // 30. Union Find
    { id: "30-0", topic: "30. Pattern: Union Find", pattern: "Union Find", text: "Introduction", link: "" },
    { id: "30-1", topic: "30. Pattern: Union Find", pattern: "Union Find", text: "Redundant Connection (medium)", link: "https://leetcode.com/problems/redundant-connection/" },
    { id: "30-2", topic: "30. Pattern: Union Find", pattern: "Union Find", text: "Number of Provinces (medium)", link: "" },
    { id: "30-3", topic: "30. Pattern: Union Find", pattern: "Union Find", text: "Is Graph Bipartite? (medium)", link: "https://leetcode.com/problems/is-graph-bipartite/" },
    { id: "30-4", topic: "30. Pattern: Union Find", pattern: "Union Find", text: "Path With Minimum Effort (medium)", link: "https://leetcode.com/problems/path-with-minimum-effort/" },

    // 31. Ordered Set
    { id: "31-0", topic: "31. Pattern: Ordered Set", pattern: "Ordered Set", text: "Introduction", link: "" },
    { id: "31-1", topic: "31. Pattern: Ordered Set", pattern: "Ordered Set", text: "Merge Similar Items (easy)", link: "https://leetcode.com/problems/merge-similar-items/" },
    { id: "31-2", topic: "31. Pattern: Ordered Set", pattern: "Ordered Set", text: "132 Pattern (medium)", link: "https://leetcode.com/problems/132-pattern/" },
    { id: "31-3", topic: "31. Pattern: Ordered Set", pattern: "Ordered Set", text: "My Calendar I (medium)", link: "https://leetcode.com/problems/my-calendar-i/" },
    { id: "31-4", topic: "31. Pattern: Ordered Set", pattern: "Ordered Set", text: "Longest Continuous Subarray (medium)", link: "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/" },

    // 32. Prefix Sum
    { id: "32-0", topic: "32. Pattern: Prefix Sum", pattern: "Prefix Sum", text: "Introduction", link: "" },
    { id: "32-1", topic: "32. Pattern: Prefix Sum", pattern: "Prefix Sum", text: "Find the Middle Index in Array (easy)", link: "https://leetcode.com/problems/find-the-middle-index-in-array/" },
    { id: "32-2", topic: "32. Pattern: Prefix Sum", pattern: "Prefix Sum", text: "Left and Right Sum Differences (easy)", link: "https://leetcode.com/problems/left-and-right-sum-differences/" },
    { id: "32-3", topic: "32. Pattern: Prefix Sum", pattern: "Prefix Sum", text: "Maximum Size Subarray Sum Equals k (medium)", link: "" },
    { id: "32-4", topic: "32. Pattern: Prefix Sum", pattern: "Prefix Sum", text: "Binary Subarrays With Sum (medium)", link: "https://leetcode.com/problems/binary-subarrays-with-sum/" },
    { id: "32-5", topic: "32. Pattern: Prefix Sum", pattern: "Prefix Sum", text: "Subarray Sums Divisible by K (medium)", link: "https://leetcode.com/problems/subarray-sums-divisible-by-k/" },
    { id: "32-6", topic: "32. Pattern: Prefix Sum", pattern: "Prefix Sum", text: "Sum of Absolute Differences in a Sorted Array (medium)", link: "https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/" },
    { id: "32-7", topic: "32. Pattern: Prefix Sum", pattern: "Prefix Sum", text: "Subarray Sum Equals K (medium)", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },

    // 33. Multi-threaded
    { id: "33-0", topic: "33. Pattern: Multi-threaded", pattern: "Multi-threaded", text: "Introduction", link: "" },
    { id: "33-1", topic: "33. Pattern: Multi-threaded", pattern: "Multi-threaded", text: "Same Tree (medium)", link: "" },
    { id: "33-2", topic: "33. Pattern: Multi-threaded", pattern: "Multi-threaded", text: "Invert Binary Tree (medium)", link: "" },
    { id: "33-3", topic: "33. Pattern: Multi-threaded", pattern: "Multi-threaded", text: "Binary Search Tree Iterator (medium)", link: "" },

    // 34. Miscellaneous
    { id: "34-1", topic: "34. Miscellaneous", pattern: "Misc", text: "Kth Smallest Number (hard)", link: "" },

    // 35. Revision
    { id: "35-1", topic: "35. Revision", pattern: "Revision", text: "Coding Patterns: A Cheat Sheet", link: "" },

    // 36. Test Your Knowledge (Easy)
    { id: "36-0", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Introduction", link: "" },
    { id: "36-1", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Two Sum (easy)", link: "https://leetcode.com/problems/two-sum/" },
    { id: "36-2", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Valid Perfect Square (easy)", link: "https://leetcode.com/problems/valid-perfect-square/" },
    { id: "36-3", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Best Time to Buy and Sell (easy)", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
    { id: "36-4", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Valid Parentheses (easy)", link: "https://leetcode.com/problems/valid-parentheses/" },
    { id: "36-5", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Subtree of Another Tree (easy)", link: "https://leetcode.com/problems/subtree-of-another-tree/" },
    { id: "36-6", topic: "36. Test Your Knowledge (Easy)", pattern: "Review", text: "Design Parking System (easy)", link: "https://leetcode.com/problems/design-parking-system/" },

    // 37. Test Your Knowledge (Medium)
    { id: "37-1", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Daily Temperatures (medium)", link: "" },
    { id: "37-2", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Group Anagrams (medium)", link: "https://leetcode.com/problems/group-anagrams/" },
    { id: "37-3", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Decode String (medium)", link: "https://leetcode.com/problems/decode-string/" },
    { id: "37-4", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Valid Sudoku (medium)", link: "https://leetcode.com/problems/valid-sudoku/" },
    { id: "37-5", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Product of Array Except Self (medium)", link: "https://leetcode.com/problems/product-of-array-except-self/" },
    { id: "37-6", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Maximum Product Subarray (medium)", link: "https://leetcode.com/problems/maximum-product-subarray/" },
    { id: "37-7", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Container With Most Water (medium)", link: "https://leetcode.com/problems/container-with-most-water/" },
    { id: "37-8", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Palindromic Substrings (medium)", link: "" },
    { id: "37-9", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Remove Nth Node From End of List (medium)", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
    { id: "37-10", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Find Minimum in Rotated Sorted Array (medium)", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
    { id: "37-11", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Pacific Atlantic Water Flow (medium)", link: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
    { id: "37-12", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Validate Binary Search Tree (medium)", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
    { id: "37-13", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Construct Binary Tree from Preorder and Inorder Traversal (medium)", link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" },
    { id: "37-14", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Clone Graph (medium)", link: "https://leetcode.com/problems/clone-graph/" },
    { id: "37-15", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "House Robber II (medium)", link: "https://leetcode.com/problems/house-robber-ii/" },
    { id: "37-16", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Decode Ways (medium)", link: "https://leetcode.com/problems/decode-ways/" },
    { id: "37-17", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Unique Paths (medium)", link: "https://leetcode.com/problems/unique-paths/" },
    { id: "37-18", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Word Break (medium)", link: "https://leetcode.com/problems/word-break/" },
    { id: "37-19", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Lowest Common Ancestor of a Binary Search Tree (medium)", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
    { id: "37-20", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Longest Consecutive Sequence (medium)", link: "" },
    { id: "37-21", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Meeting Rooms II (medium)", link: "" },
    { id: "37-22", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Encode and Decode Strings (medium)", link: "" },
    { id: "37-23", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Number of Connected Components in an Undirected Graph (medium)", link: "" },
    { id: "37-24", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Graph Valid Tree (medium)", link: "" },
    { id: "37-25", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Implement Trie (Prefix Tree) (medium)", link: "" },
    { id: "37-26", topic: "37. Test Your Knowledge (Medium)", pattern: "Review", text: "Design Add and Search Words Data Structure (medium)", link: "" },

    // 38. Test Your Knowledge (Hard)
    { id: "38-1", topic: "38. Test Your Knowledge (Hard)", pattern: "Review", text: "Longest Valid Parentheses (hard)", link: "https://leetcode.com/problems/longest-valid-parentheses/" },
    { id: "38-2", topic: "38. Test Your Knowledge (Hard)", pattern: "Review", text: "Serialize and Deserialize Binary Tree (hard)", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },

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
        // We always refresh questions if the saved ones are different length than DEFAULT_STATE to ensure updates
        const mergedQuestions = parsed.questions?.length === DEFAULT_STATE.questions.length 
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
    deleteNote,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    toggleSolved,
    isLoaded,
  };
}
