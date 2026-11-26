class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const count = new Map();
        let left = 0;
        let best = 0;

        for (let right = 0; right < s.length; right++) {
            count.set(s[right], (count.get(s[right]) || 0) +1);
            const windowLength = right - left + 1;
            const maxCount = Math.max(...count.values());


            if (windowLength - maxCount > k) {
                count.set(s[left], count.get(s[left]) - 1);
                left++;
            }

            best = Math.max(best, right - left + 1);
        }


        return best;
    }
}
