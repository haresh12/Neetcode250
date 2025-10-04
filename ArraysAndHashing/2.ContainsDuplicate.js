/**
 * https://neetcode.io/problems/duplicate-integer?list=neetcode250
 */

const containsDuplicate = (nums) => {
    return !(new Set(nums).size === nums.length);
}


const containsDuplicate2 = (nums) => {
    let obj = {};
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] in obj) {
            return true;
        } else {
            obj[nums[i]] = true;
        }
    }
    return false
}