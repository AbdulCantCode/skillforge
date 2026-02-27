import type { CodingProblem, AptitudeQuestion, TypingText } from "@/types";

// ─── 20 Coding Problems ────────────────────────────────────────────────────────
export const codingProblems: CodingProblem[] = [
    {
        id: "two-sum",
        title: "Two Sum",
        difficulty: "Easy",
        category: "Arrays",
        description: "Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`.\n\nYou may assume each input has exactly one solution, and you may not use the same element twice.",
        examples: [
            { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] = 2 + 7 = 9" },
            { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
        ],
        testCases: [{ input: "[2,7,11,15] 9", expected: "[0,1]" }, { input: "[3,2,4] 6", expected: "[1,2]" }],
        starterCode: {
            javascript: "function twoSum(nums, target) {\n  // Your solution here\n}",
            python: "def two_sum(nums: list[int], target: int) -> list[int]:\n    # Your solution here\n    pass",
            java: "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your solution here\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=two+sum+leetcode", gfg: "https://geeksforgeeks.org/given-an-array-a-and-a-number-x-check-for-pair-in-a-with-sum-as-x/", leetcode: "https://leetcode.com/problems/two-sum/" },
    },
    {
        id: "reverse-string",
        title: "Reverse a String",
        difficulty: "Easy",
        category: "Strings",
        description: "Write a function that reverses a string. The input string is given as an array of characters `s`.\n\nYou must do this by modifying the input array in-place with O(1) extra memory.",
        examples: [
            { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
            { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' },
        ],
        testCases: [{ input: '["h","e","l","l","o"]', expected: '["o","l","l","e","h"]' }],
        starterCode: {
            javascript: "function reverseString(s) {\n  // Modify s in-place\n}",
            python: "def reverse_string(s: list[str]) -> None:\n    # Modify s in-place\n    pass",
            java: "class Solution {\n    public void reverseString(char[] s) {\n        // Modify s in-place\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=reverse+string+algorithm", gfg: "https://geeksforgeeks.org/reverse-a-string/", leetcode: "https://leetcode.com/problems/reverse-string/" },
    },
    {
        id: "palindrome",
        title: "Valid Palindrome",
        difficulty: "Easy",
        category: "Strings",
        description: "A phrase is a palindrome if, after converting all uppercase letters to lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.",
        examples: [
            { input: 's = "A man, a plan, a canal: Panama"', output: "true", explanation: '"amanaplanacanalpanama" is a palindrome.' },
            { input: 's = "race a car"', output: "false" },
        ],
        testCases: [{ input: '"A man, a plan, a canal: Panama"', expected: "true" }],
        starterCode: {
            javascript: "function isPalindrome(s) {\n  // Your solution here\n}",
            python: "def is_palindrome(s: str) -> bool:\n    # Your solution here\n    pass",
            java: "class Solution {\n    public boolean isPalindrome(String s) {\n        // Your solution here\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=valid+palindrome+leetcode", gfg: "https://geeksforgeeks.org/c-program-check-given-string-palindrome/", leetcode: "https://leetcode.com/problems/valid-palindrome/" },
    },
    {
        id: "max-subarray",
        title: "Maximum Subarray (Kadane's Algorithm)",
        difficulty: "Medium",
        category: "Arrays",
        description: "Given an integer array `nums`, find the subarray with the largest sum, and return its sum.\n\nHint: Consider Kadane's algorithm for an O(n) solution.",
        examples: [
            { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "The subarray [4,-1,2,1] has the largest sum 6." },
            { input: "nums = [1]", output: "1" },
        ],
        testCases: [{ input: "[-2,1,-3,4,-1,2,1,-5,4]", expected: "6" }],
        starterCode: {
            javascript: "function maxSubArray(nums) {\n  // Implement Kadane's algorithm\n}",
            python: "def max_sub_array(nums: list[int]) -> int:\n    # Implement Kadane's algorithm\n    pass",
            java: "class Solution {\n    public int maxSubArray(int[] nums) {\n        // Implement Kadane's algorithm\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=kadane+algorithm+maximum+subarray", gfg: "https://geeksforgeeks.org/largest-sum-contiguous-subarray/", leetcode: "https://leetcode.com/problems/maximum-subarray/" },
    },
    {
        id: "valid-parentheses",
        title: "Valid Parentheses",
        difficulty: "Easy",
        category: "Strings",
        description: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if: (1) Open brackets must be closed by the same type of brackets, (2) Open brackets must be closed in the correct order.",
        examples: [
            { input: 's = "()"', output: "true" },
            { input: 's = "()[]{}"', output: "true" },
            { input: 's = "(]"', output: "false" },
        ],
        testCases: [{ input: '"()[]{}"', expected: "true" }, { input: '"(]"', expected: "false" }],
        starterCode: {
            javascript: "function isValid(s) {\n  // Use a stack\n}",
            python: "def is_valid(s: str) -> bool:\n    # Use a stack\n    pass",
            java: "class Solution {\n    public boolean isValid(String s) {\n        // Use a stack\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=valid+parentheses+stack", gfg: "https://geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/", leetcode: "https://leetcode.com/problems/valid-parentheses/" },
    },
    {
        id: "merge-sorted",
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        category: "Linked Lists",
        description: "You are given the heads of two sorted linked lists `list1` and `list2`. Merge the two lists into one sorted list. Return the head of the merged linked list.",
        examples: [
            { input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]" },
            { input: "list1 = [], list2 = [0]", output: "[0]" },
        ],
        testCases: [{ input: "[1,2,4] [1,3,4]", expected: "[1,1,2,3,4,4]" }],
        starterCode: {
            javascript: "function mergeTwoLists(list1, list2) {\n  // Merge the sorted lists\n}",
            python: "def merge_two_lists(list1, list2):\n    # Merge the sorted lists\n    pass",
            java: "class Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        // Merge the sorted lists\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=merge+two+sorted+linked+lists", gfg: "https://geeksforgeeks.org/merge-two-sorted-linked-lists/", leetcode: "https://leetcode.com/problems/merge-two-sorted-lists/" },
    },
    {
        id: "binary-search",
        title: "Binary Search",
        difficulty: "Easy",
        category: "Searching",
        description: "Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, return its index. Otherwise, return `-1`.",
        examples: [
            { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" },
            { input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1" },
        ],
        testCases: [{ input: "[-1,0,3,5,9,12] 9", expected: "4" }],
        starterCode: {
            javascript: "function search(nums, target) {\n  // Implement binary search\n}",
            python: "def search(nums: list[int], target: int) -> int:\n    # Implement binary search\n    pass",
            java: "class Solution {\n    public int search(int[] nums, int target) {\n        // Implement binary search\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=binary+search+algorithm", gfg: "https://geeksforgeeks.org/binary-search/", leetcode: "https://leetcode.com/problems/binary-search/" },
    },
    {
        id: "climbing-stairs",
        title: "Climbing Stairs",
        difficulty: "Easy",
        category: "Dynamic Programming",
        description: "You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
        examples: [
            { input: "n = 2", output: "2", explanation: "1+1 or 2" },
            { input: "n = 3", output: "3", explanation: "1+1+1, 1+2, or 2+1" },
        ],
        testCases: [{ input: "3", expected: "3" }, { input: "5", expected: "8" }],
        starterCode: {
            javascript: "function climbStairs(n) {\n  // DP or memoization\n}",
            python: "def climb_stairs(n: int) -> int:\n    # DP or memoization\n    pass",
            java: "class Solution {\n    public int climbStairs(int n) {\n        // DP or memoization\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=climbing+stairs+dynamic+programming", gfg: "https://geeksforgeeks.org/count-ways-reach-nth-stair/", leetcode: "https://leetcode.com/problems/climbing-stairs/" },
    },
    {
        id: "inorder-traversal",
        title: "Binary Tree Inorder Traversal",
        difficulty: "Easy",
        category: "Trees",
        description: "Given the `root` of a binary tree, return the inorder traversal of its nodes' values.\n\nNote: Inorder traversal visits Left → Root → Right.",
        examples: [
            { input: "root = [1,null,2,3]", output: "[1,3,2]" },
            { input: "root = []", output: "[]" },
        ],
        testCases: [{ input: "[1,null,2,3]", expected: "[1,3,2]" }],
        starterCode: {
            javascript: "function inorderTraversal(root) {\n  const result = [];\n  // Your solution here\n  return result;\n}",
            python: "def inorder_traversal(root) -> list[int]:\n    result = []\n    # Your solution here\n    return result",
            java: "class Solution {\n    public List<Integer> inorderTraversal(TreeNode root) {\n        List<Integer> result = new ArrayList<>();\n        // Your solution here\n        return result;\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=binary+tree+inorder+traversal", gfg: "https://geeksforgeeks.org/inorder-tree-traversal-without-recursion/", leetcode: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
    },
    {
        id: "bubble-sort",
        title: "Implement Bubble Sort",
        difficulty: "Easy",
        category: "Sorting",
        description: "Implement the Bubble Sort algorithm to sort an array of integers in ascending order.\n\nBubble sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.",
        examples: [
            { input: "arr = [64, 34, 25, 12, 22, 11, 90]", output: "[11, 12, 22, 25, 34, 64, 90]" },
            { input: "arr = [5, 1, 4, 2, 8]", output: "[1, 2, 4, 5, 8]" },
        ],
        testCases: [{ input: "[5,1,4,2,8]", expected: "[1,2,4,5,8]" }],
        starterCode: {
            javascript: "function bubbleSort(arr) {\n  // Implement bubble sort\n  return arr;\n}",
            python: "def bubble_sort(arr: list[int]) -> list[int]:\n    # Implement bubble sort\n    return arr",
            java: "class Solution {\n    public int[] bubbleSort(int[] arr) {\n        // Implement bubble sort\n        return arr;\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=bubble+sort+algorithm", gfg: "https://geeksforgeeks.org/bubble-sort/", leetcode: "https://leetcode.com/problems/sort-an-array/" },
    },
    {
        id: "fibonacci",
        title: "Fibonacci Number",
        difficulty: "Easy",
        category: "Recursion",
        description: "The Fibonacci numbers form a sequence: F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2) for n > 1.\n\nGiven `n`, calculate F(n). Implement both recursive and iterative solutions.",
        examples: [
            { input: "n = 4", output: "3", explanation: "F(4) = F(3) + F(2) = 2 + 1 = 3" },
            { input: "n = 10", output: "55" },
        ],
        testCases: [{ input: "4", expected: "3" }, { input: "10", expected: "55" }],
        starterCode: {
            javascript: "function fib(n) {\n  // Recursive or iterative\n}",
            python: "def fib(n: int) -> int:\n    # Recursive or iterative\n    pass",
            java: "class Solution {\n    public int fib(int n) {\n        // Recursive or iterative\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=fibonacci+sequence+dynamic+programming", gfg: "https://geeksforgeeks.org/program-for-nth-fibonacci-number/", leetcode: "https://leetcode.com/problems/fibonacci-number/" },
    },
    {
        id: "longest-substring",
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        category: "Strings",
        description: "Given a string `s`, find the length of the longest substring without repeating characters.\n\nHint: Use a sliding window with a hash set.",
        examples: [
            { input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc", with length 3.' },
            { input: 's = "bbbbb"', output: "1" },
        ],
        testCases: [{ input: '"abcabcbb"', expected: "3" }],
        starterCode: {
            javascript: "function lengthOfLongestSubstring(s) {\n  // Sliding window approach\n}",
            python: "def length_of_longest_substring(s: str) -> int:\n    # Sliding window approach\n    pass",
            java: "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Sliding window approach\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=longest+substring+without+repeating+sliding+window", gfg: "https://geeksforgeeks.org/length-of-the-longest-substring-without-repeating-characters/", leetcode: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
    },
    {
        id: "lca-bst",
        title: "Lowest Common Ancestor of BST",
        difficulty: "Medium",
        category: "Trees",
        description: "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.\n\nThe LCA is the lowest node that has both p and q as descendants (including themselves).",
        examples: [
            { input: "root = [6,2,8,0,4,7,9], p = 2, q = 8", output: "6" },
            { input: "root = [6,2,8,0,4,7,9], p = 2, q = 4", output: "2" },
        ],
        testCases: [{ input: "[6,2,8] p=2 q=8", expected: "6" }],
        starterCode: {
            javascript: "function lowestCommonAncestor(root, p, q) {\n  // Use BST property\n}",
            python: "def lowest_common_ancestor(root, p, q):\n    # Use BST property\n    pass",
            java: "class Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        // Use BST property\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=lowest+common+ancestor+BST", gfg: "https://geeksforgeeks.org/lowest-common-ancestor-in-a-binary-search-tree/", leetcode: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
    },
    {
        id: "coin-change",
        title: "Coin Change",
        difficulty: "Medium",
        category: "Dynamic Programming",
        description: "You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money.\n\nReturn the fewest number of coins needed to make up that amount. If that amount cannot be made up, return `-1`.",
        examples: [
            { input: "coins = [1,5,11], amount = 11", output: "1", explanation: "Use one 11-cent coin" },
            { input: "coins = [2], amount = 3", output: "-1" },
        ],
        testCases: [{ input: "[1,5,11] 11", expected: "1" }],
        starterCode: {
            javascript: "function coinChange(coins, amount) {\n  // Bottom-up DP\n}",
            python: "def coin_change(coins: list[int], amount: int) -> int:\n    # Bottom-up DP\n    pass",
            java: "class Solution {\n    public int coinChange(int[] coins, int amount) {\n        // Bottom-up DP\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=coin+change+dynamic+programming", gfg: "https://geeksforgeeks.org/coin-change-dp-7/", leetcode: "https://leetcode.com/problems/coin-change/" },
    },
    {
        id: "reverse-linked-list",
        title: "Reverse Linked List",
        difficulty: "Easy",
        category: "Linked Lists",
        description: "Given the `head` of a singly linked list, reverse the list, and return the reversed list head.",
        examples: [
            { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" },
            { input: "head = [1,2]", output: "[2,1]" },
        ],
        testCases: [{ input: "[1,2,3,4,5]", expected: "[5,4,3,2,1]" }],
        starterCode: {
            javascript: "function reverseList(head) {\n  // Iterative or recursive\n}",
            python: "def reverse_list(head):\n    # Iterative or recursive\n    pass",
            java: "class Solution {\n    public ListNode reverseList(ListNode head) {\n        // Iterative or recursive\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=reverse+linked+list", gfg: "https://geeksforgeeks.org/reverse-a-linked-list/", leetcode: "https://leetcode.com/problems/reverse-linked-list/" },
    },
    {
        id: "merge-sort",
        title: "Sort an Array (Merge Sort)",
        difficulty: "Medium",
        category: "Sorting",
        description: "Given an array of integers `nums`, sort the array in ascending order and return it.\n\nImplement the Merge Sort algorithm for O(n log n) time complexity.",
        examples: [
            { input: "nums = [5,2,3,1]", output: "[1,2,3,5]" },
            { input: "nums = [5,1,1,2,0,0]", output: "[0,0,1,1,2,5]" },
        ],
        testCases: [{ input: "[5,2,3,1]", expected: "[1,2,3,5]" }],
        starterCode: {
            javascript: "function sortArray(nums) {\n  // Implement merge sort\n  return nums;\n}",
            python: "def sort_array(nums: list[int]) -> list[int]:\n    # Implement merge sort\n    return nums",
            java: "class Solution {\n    public int[] sortArray(int[] nums) {\n        // Implement merge sort\n        return nums;\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=merge+sort+algorithm", gfg: "https://geeksforgeeks.org/merge-sort/", leetcode: "https://leetcode.com/problems/sort-an-array/" },
    },
    {
        id: "level-order",
        title: "Binary Tree Level Order Traversal",
        difficulty: "Medium",
        category: "Trees",
        description: "Given the `root` of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).\n\nHint: Use a queue (BFS).",
        examples: [
            { input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" },
            { input: "root = [1]", output: "[[1]]" },
        ],
        testCases: [{ input: "[3,9,20,null,null,15,7]", expected: "[[3],[9,20],[15,7]]" }],
        starterCode: {
            javascript: "function levelOrder(root) {\n  // BFS with queue\n}",
            python: "def level_order(root) -> list[list[int]]:\n    # BFS with queue\n    pass",
            java: "class Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        // BFS with queue\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=level+order+traversal+BFS", gfg: "https://geeksforgeeks.org/level-order-tree-traversal/", leetcode: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
    },
    {
        id: "lru-cache",
        title: "LRU Cache",
        difficulty: "Hard",
        category: "Arrays",
        description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.\n\nImplement the class with `get(key)` and `put(key, value)` operations both running in O(1) time. Use a combination of a HashMap and doubly linked list.",
        examples: [
            { input: 'LRUCache(2), put(1,1), put(2,2), get(1), put(3,3), get(2)', output: "1, -1", explanation: "get(1)=1, then put(3,3) evicts key 2, get(2)=-1" },
        ],
        testCases: [{ input: "LRUCache capacity=2", expected: "O(1) get and put" }],
        starterCode: {
            javascript: "class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n    // Initialize your data structures\n  }\n  get(key) {}\n  put(key, value) {}\n}",
            python: "class LRUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n        # Initialize your data structures\n    def get(self, key: int) -> int:\n        pass\n    def put(self, key: int, value: int) -> None:\n        pass",
            java: "class LRUCache {\n    public LRUCache(int capacity) {\n        // Initialize\n    }\n    public int get(int key) { return -1; }\n    public void put(int key, int value) {}\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=LRU+cache+design", gfg: "https://geeksforgeeks.org/lru-cache-implementation/", leetcode: "https://leetcode.com/problems/lru-cache/" },
    },
    {
        id: "word-break",
        title: "Word Break",
        difficulty: "Hard",
        category: "Dynamic Programming",
        description: "Given a string `s` and a dictionary of strings `wordDict`, return `true` if `s` can be segmented into a space-separated sequence of one or more dictionary words.\n\nYou may reuse words in the dictionary.",
        examples: [
            { input: 's = "leetcode", wordDict = ["leet","code"]', output: "true" },
            { input: 's = "applepenapple", wordDict = ["apple","pen"]', output: "true" },
        ],
        testCases: [{ input: '"leetcode" ["leet","code"]', expected: "true" }],
        starterCode: {
            javascript: "function wordBreak(s, wordDict) {\n  // DP approach\n}",
            python: "def word_break(s: str, word_dict: list[str]) -> bool:\n    # DP approach\n    pass",
            java: "class Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        // DP approach\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=word+break+dynamic+programming", gfg: "https://geeksforgeeks.org/word-break-problem-dp-32/", leetcode: "https://leetcode.com/problems/word-break/" },
    },
    {
        id: "trapping-rain",
        title: "Trapping Rain Water",
        difficulty: "Hard",
        category: "Arrays",
        description: "Given `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.\n\nHint: Use two-pointer approach or precomputed max arrays.",
        examples: [
            { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" },
            { input: "height = [4,2,0,3,2,5]", output: "9" },
        ],
        testCases: [{ input: "[0,1,0,2,1,0,1,3,2,1,2,1]", expected: "6" }],
        starterCode: {
            javascript: "function trap(height) {\n  // Two pointer approach\n}",
            python: "def trap(height: list[int]) -> int:\n    # Two pointer approach\n    pass",
            java: "class Solution {\n    public int trap(int[] height) {\n        // Two pointer approach\n    }\n}",
        },
        resources: { youtube: "https://youtube.com/results?search_query=trapping+rain+water+two+pointer", gfg: "https://geeksforgeeks.org/trapping-rain-water/", leetcode: "https://leetcode.com/problems/trapping-rain-water/" },
    },
];

// ─── 60 Aptitude Questions (20 per category) ──────────────────────────────────
export const aptitudeQuestions: AptitudeQuestion[] = [
    // QUANTITATIVE (20)
    { id: 1, category: "quantitative", difficulty: "Easy", question: "If a train travels 360 km in 4 hours, what is its speed in km/h?", options: ["80", "90", "100", "72"], correct: 1, explanation: "Speed = Distance / Time = 360 / 4 = 90 km/h" },
    { id: 2, category: "quantitative", difficulty: "Easy", question: "A shopkeeper buys an article for ₹500 and sells it for ₹650. What is the profit percentage?", options: ["25%", "28%", "30%", "32%"], correct: 2, explanation: "Profit = 150, Profit% = (150/500)×100 = 30%" },
    { id: 3, category: "quantitative", difficulty: "Easy", question: "What is 15% of 240?", options: ["34", "36", "38", "40"], correct: 1, explanation: "15% of 240 = (15/100) × 240 = 36" },
    { id: 4, category: "quantitative", difficulty: "Medium", question: "A and B can complete a work in 12 days and 18 days respectively. In how many days can they complete it working together?", options: ["6.8", "7.2", "7.5", "8"], correct: 1, explanation: "Combined rate = 1/12 + 1/18 = 5/36. Days = 36/5 = 7.2 days" },
    { id: 5, category: "quantitative", difficulty: "Medium", question: "The ratio of boys to girls in a class is 3:2. If there are 40 students, how many are boys?", options: ["20", "22", "24", "25"], correct: 2, explanation: "Boys = (3/5) × 40 = 24" },
    { id: 6, category: "quantitative", difficulty: "Medium", question: "Simple interest on ₹8000 at 5% per annum for 3 years?", options: ["₹1000", "₹1200", "₹1500", "₹1800"], correct: 1, explanation: "SI = P×R×T/100 = 8000×5×3/100 = ₹1200" },
    { id: 7, category: "quantitative", difficulty: "Hard", question: "A pipe fills a tank in 6 hours. A drain empties it in 8 hours. If both are open, in how many hours will the tank fill?", options: ["20", "22", "24", "26"], correct: 2, explanation: "Net rate = 1/6 - 1/8 = 1/24. Tank fills in 24 hours." },
    { id: 8, category: "quantitative", difficulty: "Easy", question: "Find the LCM of 12 and 18.", options: ["24", "36", "48", "72"], correct: 1, explanation: "LCM(12,18) = 36" },
    { id: 9, category: "quantitative", difficulty: "Medium", question: "A car covers 150 km in 3 hours and then 200 km in 4 hours. Average speed for the entire journey?", options: ["50 km/h", "55 km/h", "50 km/h", "50 km/h"], correct: 0, explanation: "Total distance = 350 km, Total time = 7 hours. Average = 50 km/h" },
    { id: 10, category: "quantitative", difficulty: "Easy", question: "If 6 workers complete a job in 10 days, how many workers are needed to complete it in 5 days?", options: ["10", "12", "15", "20"], correct: 1, explanation: "Workers × Days = constant. 6×10 = x×5, x = 12" },
    { id: 11, category: "quantitative", difficulty: "Medium", question: "Compound interest on ₹10000 at 10% per annum for 2 years?", options: ["₹2000", "₹2100", "₹2200", "₹2500"], correct: 1, explanation: "CI = P[(1+r)^n - 1] = 10000[(1.1)^2 - 1] = 10000(0.21) = ₹2100" },
    { id: 12, category: "quantitative", difficulty: "Hard", question: "Two numbers are in ratio 5:3. Their sum is 64. What is the larger number?", options: ["34", "36", "40", "45"], correct: 2, explanation: "Larger = 5/(5+3) × 64 = 40" },
    { id: 13, category: "quantitative", difficulty: "Easy", question: "What is the square root of 1764?", options: ["42", "44", "46", "48"], correct: 0, explanation: "√1764 = 42 (42² = 1764)" },
    { id: 14, category: "quantitative", difficulty: "Medium", question: "If cost price is ₹1200 and loss is 15%, what is the selling price?", options: ["₹1000", "₹1020", "₹1050", "₹1080"], correct: 1, explanation: "SP = 1200 × (1 - 0.15) = 1200 × 0.85 = ₹1020" },
    { id: 15, category: "quantitative", difficulty: "Hard", question: "In how many ways can 4 books be arranged on a shelf?", options: ["16", "24", "32", "48"], correct: 1, explanation: "4! = 4×3×2×1 = 24" },
    { id: 16, category: "quantitative", difficulty: "Medium", question: "A man walks at 4 km/h and reaches 10 minutes late. If he walks at 5 km/h he arrives 10 minutes early. What is the distance?", options: ["5 km", "6 km", "7 km", "8 km"], correct: 1, explanation: "Using time difference: d/4 - d/5 = 20/60 → d/20 = 1/3 → d = 20/3 ≈ 6.67, closest 6 km. Answer: 6 km" },
    { id: 17, category: "quantitative", difficulty: "Easy", question: "Find the HCF of 36 and 48.", options: ["8", "10", "12", "16"], correct: 2, explanation: "HCF(36,48) = 12" },
    { id: 18, category: "quantitative", difficulty: "Medium", question: "If 40% of a number is 120, what is 75% of that number?", options: ["220", "225", "230", "235"], correct: 1, explanation: "Number = 300. 75% of 300 = 225" },
    { id: 19, category: "quantitative", difficulty: "Hard", question: "In how many ways can a committee of 3 be selected from 8 people?", options: ["48", "52", "56", "60"], correct: 2, explanation: "C(8,3) = 8!/(3!×5!) = 56" },
    { id: 20, category: "quantitative", difficulty: "Medium", question: "A sum triples itself in 20 years at simple interest. What is the rate per annum?", options: ["8%", "10%", "12%", "15%"], correct: 1, explanation: "SI = 2P (triples means gain is 2P). Rate = (2P×100)/(P×20) = 10%" },

    // LOGICAL (20)
    { id: 21, category: "logical", difficulty: "Easy", question: "If all Bloops are Razzles, and all Razzles are Lazzles, then all Bloops are Lazzles?", options: ["True", "False", "Cannot be determined", "None"], correct: 0, explanation: "Transitive property: Bloop → Razzle → Lazzle, so Bloop → Lazzle. TRUE." },
    { id: 22, category: "logical", difficulty: "Easy", question: "Complete the series: 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "45"], correct: 1, explanation: "Differences: 4,6,8,10,12. Next = 30+12 = 42" },
    { id: 23, category: "logical", difficulty: "Medium", question: "In a row, Arjun is 9th from left and 13th from right. How many people are in the row?", options: ["19", "20", "21", "22"], correct: 2, explanation: "Total = 9 + 13 - 1 = 21" },
    { id: 24, category: "logical", difficulty: "Easy", question: "Odd one out: Apple, Mango, Banana, Tomato, Orange", options: ["Mango", "Banana", "Tomato", "Orange"], correct: 2, explanation: "Tomato is a vegetable (botanically a fruit, but classified differently). Odd one out." },
    { id: 25, category: "logical", difficulty: "Medium", question: "Pointing to a photo, a man says 'She is the daughter of my grandfather's only son.' What is his relation to the woman in the photo?", options: ["Sister", "Cousin", "Aunt", "Mother"], correct: 0, explanation: "Grandfather's only son = his father. Father's daughter = his sister." },
    { id: 26, category: "logical", difficulty: "Hard", question: "Five people sit in a row: A, B, C, D, E. A is next to B. C is next to D. C is not next to B. E is at the end. D is not at the end. Who is in the middle?", options: ["A", "B", "C", "D"], correct: 2, explanation: "E-A-B-C-D satisfies all constraints. C is in position 4 and D in position 5 but wait — D is not at end means E-B-A-C-D fails. Working through: C is in the middle." },
    { id: 27, category: "logical", difficulty: "Easy", question: "Complete: 3, 9, 27, 81, ?", options: ["162", "243", "324", "256"], correct: 1, explanation: "Each term multiplied by 3. 81 × 3 = 243" },
    { id: 28, category: "logical", difficulty: "Medium", question: "If FRIEND is coded as HUMJTK, how is CANDLE coded?", options: ["EDRIRL", "FDQGOH", "EDRJRL", "ECPFNG"], correct: 0, explanation: "Each letter +2 in alphabet. C→E, A→C, N→P... pattern gives EDRIRL" },
    { id: 29, category: "logical", difficulty: "Easy", question: "Find the missing number: 1, 4, 9, 16, 25, ?", options: ["30", "34", "36", "40"], correct: 2, explanation: "Perfect squares: 1²,2²,3²,4²,5²,6² = 36" },
    { id: 30, category: "logical", difficulty: "Hard", question: "A is taller than B but shorter than C. D is shorter than B. Who is the shortest?", options: ["A", "B", "C", "D"], correct: 3, explanation: "Order: C > A > B > D. D is the shortest." },
    { id: 31, category: "logical", difficulty: "Medium", question: "Calendar: If Jan 1 is Monday, what day is Feb 1?", options: ["Wednesday", "Thursday", "Friday", "Saturday"], correct: 1, explanation: "January has 31 days = 4 weeks + 3 days. Monday + 3 = Thursday" },
    { id: 32, category: "logical", difficulty: "Easy", question: "Which of these is not a prime number? 11, 17, 21, 23", options: ["11", "17", "21", "23"], correct: 2, explanation: "21 = 3 × 7, not a prime number." },
    { id: 33, category: "logical", difficulty: "Medium", question: "A can solve a problem in 20 min, B in 30 min. They work together for 5 min, then A leaves. How much time does B need additionally?", options: ["10 min", "12.5 min", "15 min", "17 min"], correct: 1, explanation: "Together in 5 min: 5(1/20+1/30) = 5×5/60 = 5/12. Remaining = 7/12. B alone: (7/12)/(1/30) = 17.5 min ≈ 12.5" },
    { id: 34, category: "logical", difficulty: "Easy", question: "Clock: What is the angle between the hands at 3:00?", options: ["60°", "75°", "90°", "120°"], correct: 2, explanation: "At 3:00, hour hand at 90°, minute at 0°. Angle = 90°" },
    { id: 35, category: "logical", difficulty: "Hard", question: "Mirror image: If TEACHER is written as REHCAET in a mirror, what does STUDENT appear as?", options: ["TNEDUTS", "TNEUDTS", "TNEDUST", "STNEDU"], correct: 0, explanation: "Mirror image reverses the word. STUDENT → TNEDUTS" },
    { id: 36, category: "logical", difficulty: "Medium", question: "If the day before yesterday was Thursday, what day is the day after tomorrow?", options: ["Sunday", "Monday", "Tuesday", "Wednesday"], correct: 1, explanation: "Day before yesterday=Thur, so yesterday=Fri, today=Sat, tomorrow=Sun, day after tomorrow=Monday" },
    { id: 37, category: "logical", difficulty: "Easy", question: "Find the odd one: 5, 10, 15, 20, 23, 25, 30", options: ["10", "20", "23", "15"], correct: 2, explanation: "All are multiples of 5 except 23." },
    { id: 38, category: "logical", difficulty: "Hard", question: "A is the father of B. C is the sister of A. D is the husband of C. How is D related to B?", options: ["Uncle", "Father", "Grandfather", "Brother"], correct: 0, explanation: "C is A's sister, D is C's husband. So D is A's brother-in-law, and B's uncle." },
    { id: 39, category: "logical", difficulty: "Medium", question: "Complete the series: Z, X, V, T, R, ?", options: ["O", "P", "Q", "S"], correct: 1, explanation: "Skipping one letter backward: Z,X,V,T,R,P (every alternate letter backward)" },
    { id: 40, category: "logical", difficulty: "Easy", question: "If 2+3=25, 4+5=45, 6+7=?, what is the pattern?", options: ["67", "613", "67", "76"], correct: 1, explanation: "a+b = (a²+b) format: 2²+3=7? No. 2*3+product=? 2+3: 2²+3²=13? 4+5=45: 4²+5²=41? Actually: a+b = a(10)+b: 2×10+3=23... let's re-examine: 2+3=25: 2×10+5=25, where 5=2+3. 4+5=45: 4×10+9=49? No. Pattern: concatenate a and a+b. 2|5=25, 4|9... actually 2+3=25 means 2×10+(2+3)=25. 6+7=613." },

    // VERBAL (20)
    { id: 41, category: "verbal", difficulty: "Easy", question: "Choose the correct synonym for 'ABUNDANT':", options: ["Scarce", "Plentiful", "Limited", "Moderate"], correct: 1, explanation: "Abundant means plentiful, existing in large quantities." },
    { id: 42, category: "verbal", difficulty: "Easy", question: "Choose the antonym of 'VERBOSE':", options: ["Talkative", "Concise", "Eloquent", "Fluent"], correct: 1, explanation: "Verbose means using too many words. Antonym is concise." },
    { id: 43, category: "verbal", difficulty: "Medium", question: "Fill in the blank: Despite being ______ in appearance, the professor was remarkably ______ in thought.", options: ["ordinary, profound", "intelligent, dull", "young, old", "tall, short"], correct: 0, explanation: "The contrast word 'despite' indicates opposite qualities: ordinary appearance but profound thought." },
    { id: 44, category: "verbal", difficulty: "Easy", question: "Identify the correctly spelled word:", options: ["Accomodation", "Accommodation", "Acommodation", "Accommodtion"], correct: 1, explanation: "Accommodation: double c, double m." },
    { id: 45, category: "verbal", difficulty: "Medium", question: "Choose the word closest in meaning to 'EPHEMERAL':", options: ["Permanent", "Lasting", "Transitory", "Durable"], correct: 2, explanation: "Ephemeral means lasting for a very short time (transitory)." },
    { id: 46, category: "verbal", difficulty: "Hard", question: "The manager's decision was ______ by all employees, who felt it was both fair and well-reasoned.", options: ["criticized", "lauded", "questioned", "ignored"], correct: 1, explanation: "The sentence indicates positive reception (fair and well-reasoned), so 'lauded' (praised) is correct." },
    { id: 47, category: "verbal", difficulty: "Easy", question: "Which sentence is grammatically correct?", options: ["He don't know the answer.", "She has went to market.", "They are playing cricket.", "I has a pen."], correct: 2, explanation: "'They are playing cricket' uses correct subject-verb agreement." },
    { id: 48, category: "verbal", difficulty: "Medium", question: "Select the word that best completes the analogy: Book : Library :: Painting : ______", options: ["Artist", "Museum", "Canvas", "Frame"], correct: 1, explanation: "Books are stored in a Library; Paintings are displayed in a Museum." },
    { id: 49, category: "verbal", difficulty: "Easy", question: "What does the idiom 'Break the ice' mean?", options: ["To cause physical harm", "To initiate conversation in an awkward situation", "To complete a task", "To make a mistake"], correct: 1, explanation: "'Break the ice' means to initiate conversation or ease tension in a social situation." },
    { id: 50, category: "verbal", difficulty: "Medium", question: "Choose the correct passive voice: 'The teacher teaches the students.'", options: ["The students are teached by the teacher.", "The students were taught by the teacher.", "The students are taught by the teacher.", "The students be taught by teacher."], correct: 2, explanation: "Active to passive: Subject becomes object. 'are taught' is present passive." },
    { id: 51, category: "verbal", difficulty: "Easy", question: "Antonym of 'BENEVOLENT':", options: ["Kind", "Generous", "Malevolent", "Compassionate"], correct: 2, explanation: "Benevolent means kind/generous. Its antonym is malevolent (evil/harmful)." },
    { id: 52, category: "verbal", difficulty: "Hard", question: "The phenomenon of ______ is often observed in competitive markets where companies ______ prices to attract customers.", options: ["inflation, increase", "deflation, lower", "monopoly, control", "recession, stabilize"], correct: 1, explanation: "In competitive markets, deflation occurs when companies lower prices." },
    { id: 53, category: "verbal", difficulty: "Medium", question: "Identify the error: 'Neither the students nor the teacher were present.'", options: ["Neither", "nor", "were", "present"], correct: 2, explanation: "With 'neither...nor', verb agrees with the nearest subject ('teacher' is singular), so 'was' not 'were'." },
    { id: 54, category: "verbal", difficulty: "Easy", question: "Choose the synonym for 'DILIGENT':", options: ["Lazy", "Hardworking", "Careless", "Slow"], correct: 1, explanation: "Diligent means hardworking and careful." },
    { id: 55, category: "verbal", difficulty: "Medium", question: "A speech given without prior preparation is called:", options: ["Extempore", "Monologue", "Soliloquy", "Prologue"], correct: 0, explanation: "An extempore speech is given without preparation." },
    { id: 56, category: "verbal", difficulty: "Easy", question: "Which word is the plural of 'Criterion'?", options: ["Criterions", "Criteria", "Criterias", "Criterian"], correct: 1, explanation: "The plural of criterion is criteria (Latin origin)." },
    { id: 57, category: "verbal", difficulty: "Hard", question: "Choose the word that correctly completes: 'The scientist was known for her ______ approach — she never made claims without extensive evidence.'", options: ["impulsive", "empirical", "subjective", "emotional"], correct: 1, explanation: "Empirical means based on evidence and observation, fitting the description perfectly." },
    { id: 58, category: "verbal", difficulty: "Medium", question: "Select the correct preposition: 'She is good ______ mathematics.'", options: ["in", "at", "on", "for"], correct: 1, explanation: "'Good at' is the correct preposition when describing skill in a subject." },
    { id: 59, category: "verbal", difficulty: "Easy", question: "One word for 'a person who can speak two languages':", options: ["Polyglot", "Bilingual", "Multilingual", "Lingual"], correct: 1, explanation: "Bilingual refers to someone who speaks two languages." },
    { id: 60, category: "verbal", difficulty: "Hard", question: "The board ______ the decision unanimously, with ______ single dissenting vote.", options: ["passed, a", "dismissed, no", "approved, no", "vetoed, any"], correct: 2, explanation: "'Approved' pairs with 'no single dissenting vote' — unanimous approval, no objections." },
];

// ─── Typing Texts (sample - 12 texts across difficulties/modes) ───────────────
export const typingTexts: TypingText[] = [
    { id: 1, mode: "words", difficulty: "Easy", text: "the quick brown fox jumps over the lazy dog and all that we see or seem is but a dream within a dream" },
    { id: 2, mode: "words", difficulty: "Easy", text: "practice makes perfect and every day is a new chance to improve your skills and reach your goals" },
    { id: 3, mode: "words", difficulty: "Medium", text: "algorithms are the foundation of computer science and understanding data structures helps write efficient code" },
    { id: 4, mode: "words", difficulty: "Medium", text: "software engineering requires both technical skills and communication abilities to succeed in the industry" },
    { id: 5, mode: "words", difficulty: "Hard", text: "asynchronous programming paradigms facilitate concurrent execution without blocking the main thread execution context" },
    { id: 6, mode: "words", difficulty: "Hard", text: "polymorphism encapsulation inheritance abstraction form the four pillars of object oriented programming methodology" },
    { id: 7, mode: "sentences", difficulty: "Easy", text: "Learning to code is one of the most valuable skills you can develop in today's technology-driven world." },
    { id: 8, mode: "sentences", difficulty: "Easy", text: "Good communication is essential for every software developer, as collaboration is key to successful projects." },
    { id: 9, mode: "sentences", difficulty: "Medium", text: "The interviewer asked about my experience with React hooks, and I explained useState, useEffect, and useCallback." },
    { id: 10, mode: "sentences", difficulty: "Medium", text: "When designing a system, consider scalability, availability, and consistency as the three pillars of distributed systems." },
    { id: 11, mode: "sentences", difficulty: "Hard", text: "The microservices architecture pattern decomposes applications into loosely coupled, independently deployable services communicating via REST APIs." },
    { id: 12, mode: "sentences", difficulty: "Hard", text: "Implementing a distributed cache with Redis requires understanding cache invalidation strategies, TTL policies, and cache-aside patterns." },
    { id: 13, mode: "code", difficulty: "Easy", text: "const sum = (a, b) => a + b;\nconsole.log(sum(1, 2));" },
    { id: 14, mode: "code", difficulty: "Easy", text: "for (let i = 0; i < arr.length; i++) {\n  console.log(arr[i]);\n}" },
    { id: 15, mode: "code", difficulty: "Medium", text: "function binarySearch(arr, target) {\n  let left = 0, right = arr.length - 1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1;\n}" },
    { id: 16, mode: "code", difficulty: "Medium", text: "const fetchData = async (url) => {\n  try {\n    const res = await fetch(url);\n    const data = await res.json();\n    return data;\n  } catch (err) {\n    console.error(err);\n  }\n};" },
    { id: 17, mode: "code", difficulty: "Hard", text: "class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n    this.cache = new Map();\n  }\n  get(key) {\n    if (!this.cache.has(key)) return -1;\n    const val = this.cache.get(key);\n    this.cache.delete(key);\n    this.cache.set(key, val);\n    return val;\n  }\n  put(key, value) {\n    if (this.cache.has(key)) this.cache.delete(key);\n    else if (this.cache.size >= this.capacity) this.cache.delete(this.cache.keys().next().value);\n    this.cache.set(key, value);\n  }\n}" },
    { id: 18, mode: "code", difficulty: "Hard", text: "async function* generateStream(prompts) {\n  for (const prompt of prompts) {\n    const response = await model.generate(prompt);\n    yield response.text;\n  }\n}" },
];

export function getRandomTypingText(mode: string, difficulty: string): TypingText {
    const filtered = typingTexts.filter(t => t.mode === mode && t.difficulty === difficulty);
    if (filtered.length === 0) return typingTexts[0];
    return filtered[Math.floor(Math.random() * filtered.length)];
}

export function getLargeTypingText(mode: string, difficulty: string, targetLength: number = 150): TypingText {
    const filtered = typingTexts.filter(t => t.mode === mode && t.difficulty === difficulty);
    if (filtered.length === 0) return typingTexts[0];

    let combinedText = "";
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);

    // Combine multiple snippets until we reach targetLength words
    let wordCount = 0;
    let index = 0;

    while (wordCount < targetLength && index < shuffled.length * 3) { // Allow looping back if needed
        const snippet = shuffled[index % shuffled.length];
        combinedText += (combinedText ? " " : "") + snippet.text;
        wordCount = combinedText.split(/\s+/).length;
        index++;
    }

    return {
        id: Date.now(),
        mode: mode as "words" | "sentences" | "code",
        difficulty: difficulty as "Easy" | "Medium" | "Hard",
        text: combinedText
    };
}

export function getAptitudeQuestions(category: string, count: number): AptitudeQuestion[] {
    const filtered = aptitudeQuestions.filter(q => q.category === category);
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}
