/*
========================================
Problem: Longest Common Prefix
========================================

Given an array of strings strs, find the longest common prefix string 
amongst all the strings.

If there is no common prefix, return an empty string "".

----------------------------------------
Examples:

Input: strs = ["flower","flow","flight"]
Output: "fl"

Input: strs = ["dog","racecar","car"]
Output: ""

----------------------------------------
Explanation:

A prefix is the starting part of a string.

Example:
"flower" → prefixes: "f", "fl", "flo", "flow"

We need to find the longest prefix that is common in ALL strings.

----------------------------------------
Approach:

1. Take the first string as reference
2. Loop through each character index (i)
3. Compare that character with all other strings
4. If mismatch found → stop
5. Return substring from 0 to i

----------------------------------------
Time Complexity: O(n * m)
n = number of strings
m = length of shortest string

Space Complexity: O(1)

========================================
*/

var longestCommonPrefix = function(strs) {
    if (strs.length === 0) return "";

    let first = strs[0];

    for (let i = 0; i < first.length; i++) {
        for (let j = 1; j < strs.length; j++) {

            // Compare characters at same index
            if (strs[j][i] !== first[i]) {
                return first.slice(0, i);
            }

        }
    }

    return first;
};


// ----------------------
// Test Cases (Optional)
// ----------------------

console.log(longestCommonPrefix(["flower","flow","flight"])); // "fl"
console.log(longestCommonPrefix(["dog","racecar","car"]));    // ""
console.log(longestCommonPrefix(["apple","ape","april"]));    // "ap"