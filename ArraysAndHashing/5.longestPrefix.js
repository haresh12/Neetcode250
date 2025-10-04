/**
 * https://neetcode.io/problems/longest-common-prefix?list=neetcode250
 */


const longestPrefix = (strs) => {
    let longest = strs[0];
    for (let i = 1; i < strs.length; i++) {
        longest = getNewLongestPrefix(longest, strs[i]);
        if (longest === "") {
            return "";
        }
    }
    return longest;
}

const getNewLongestPrefix = (strA, strB) => {
    let res = '';
    let i = 0;
    while (true) {
        if (strA[i] && strB[i] && strA[i] === strB[i]) {
            res += strA[i];
            i++;
        } else {
            return res;
        }
    }
}