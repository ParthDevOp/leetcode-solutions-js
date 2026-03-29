/*
========================================
Problem: Roman to Integer
========================================

Given a string s representing a Roman numeral, convert it to an integer.

Roman numerals are represented by seven symbols:

I = 1
V = 5
X = 10
L = 50
C = 100
D = 500
M = 1000

----------------------------------------
Rules:

1. Symbols are written from largest to smallest (left to right)
2. If a smaller value comes before a larger value → subtract

Special cases:
- IV = 4
- IX = 9
- XL = 40
- XC = 90
- CD = 400
- CM = 900

----------------------------------------
Examples:

Input: "III"
Output: 3

Input: "LVIII"
Output: 58

Input: "MCMXCIV"
Output: 1994

----------------------------------------
Approach:

- Use a map to store Roman values
- Traverse the string
- Compare current value with next value
    → if current < next → subtract
    → else → add

----------------------------------------
Time Complexity: O(n)
Space Complexity: O(1)
========================================
*/

var romanToInt = function(s) {
    let map = {
        I: 1, V: 5, X: 10,
        L: 50, C: 100,
        D: 500, M: 1000
    };

    let total = 0;

    for (let i = 0; i < s.length; i++) {
        let current = map[s[i]];
        let next = map[s[i + 1]];

        if (current < next) {
            total -= current;
        } else {
            total += current;
        }
    }

    return total;
};


// Test Cases 


console.log(romanToInt("III"));      
console.log(romanToInt("LVIII"));    
console.log(romanToInt("MCMXCIV"));  