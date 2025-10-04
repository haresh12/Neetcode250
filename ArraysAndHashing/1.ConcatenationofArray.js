
/**
 *  https://neetcode.io/problems/concatenation-of-array?list=neetcode250
 */


const concateArray = (nums) => {
    return [...nums, ...nums];
}

/**
 * this is better if interviewer just ask that now do three time , more 
 */
const concateArray2 = (nums) => {
    let result = []
    const times = (nums, n) => {
        for (let i = 0; i < n; i++) {
            for (let i = 0; i < nums.length; i++) {
                result.push(nums[i]);
            }
        }
        return result;
    }
    return times(nums, 2); 
}

