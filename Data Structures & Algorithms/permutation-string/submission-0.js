class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) {
            return false;
        }
        const s1Count = new Array(26).fill(0);
        const windowCount = new Array(26).fill(0);

        for (const ch of s1) {
            s1Count[ch.charCodeAt(0) - 97]++;
            }

        for (let r = 0; r < s2.length; r++) {
            windowCount[s2.charCodeAt(r) - 97]++;                 // 1. add s2[r] to windowCount

            if (r >= s1.length) {                                 // 3. only once
                windowCount[s2.charCodeAt(r - s1.length) - 97]--;
            }

            if (windowCount.join() === s1Count.join()) {
                return true;
            }
        }                 

        return false;
    }
}
