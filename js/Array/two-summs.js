// ==========================
// Problem: Two Sum
// ==========================

// Given an array of integers nums and an integer target,
// return indices of the two numbers such that they add up to target.

// You may assume that each input would have exactly one solution,
// and you may not use the same element twice.

// You can return the answer in any order.

// --------------------------
// Example:
// nums = [2,7,11,15], target = 9
// Output: [0,1]
// Explanation: nums[0] + nums[1] = 9
// --------------------------

// Approach:
// Use a HashMap to store numbers and their indices.
// For each number, calculate the required value (target - current).
// If it exists in map → return indices.
// Else → store current number.

var twoSum = function(nums, target) {
    let map = new Map();

    for (let i = 0; i < nums.length; i++) {
        let needed = target - nums[i];

        if (map.has(needed)) {
            return [map.get(needed), i];
        }

        map.set(nums[i], i);
    }
};

//output  
console.log(twoSum([2,7,11,15], 9)); // [0,1]    