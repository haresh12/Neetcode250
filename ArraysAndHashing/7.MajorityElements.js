/**
 * https://neetcode.io/problems/majority-element?list=neetcode250
 */

/**
 * SEE FOR THIS KIND OF PROBLEMS ITS EASY TO GET BRUTE FORCE SOLUTION BUT REAL ISSUE IN IS 
 * ALGORIGHTM BECAUSE REMEMBER THOSE ALGORIGHTM IS HARD
 */


const majorityElements = (nums) => {
    let numMap = new Map();
    for (let i = 0; i < nums.length; i++) {

        let curr = nums[i];
        if (numMap.has(curr)) {
            numMap.set(curr, numMap.get(curr) + 1);
        } else {
            numMap.set(curr, 1);
        }

        if (numMap.get(curr) > Number(nums.length / 2)) {
            return curr;
        }
    }
}