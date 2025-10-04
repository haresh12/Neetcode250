/**
 * https://neetcode.io/problems/two-integer-sum?list=neetcode250
 */


const twoSum = (nums, target) => {
    let map = new Map();
    for (let i = 0; i < nums.length; i++) {
        let left = target - nums[i];
        if (map.has(left)) {
            return [map.get(left), i];
        } else {
            map.set(nums[i], i)
        }
    }
    return [0, 0]
}