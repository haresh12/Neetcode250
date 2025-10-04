/**
 * Anagram : https://neetcode.io/problems/is-anagram?list=neetcode250
 */


const isAnagarm = (s, t) => {
    if (s.length !== t.length) return false;
    let sSort = s.split('').sort();
    let tSort = t.split('').sort();

    return sSort.join('') === tSort.join('');
}


const isAnagram2 = (s, t) => {
    if (s.length !== t.length) return false;
    let sObj = {};
    let tObj = {};

    for (let i = 0; i < s.length; i++) {
        if (s[i] in sObj) {
            sObj[s[i]] += 1;
        } else {
            sObj[s[i]] = 1;
        }
        if (t[i] in tObj) {
            tObj[t[i]] += 1;
        } else {
            tObj[t[i]] = 1;
        }
    }
    for (let key in sObj) {
        if (sObj[key] !== tObj[key]) {
            return false;
        }
    }
    return true;
}