/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (s) {
    let maxGlobal = "";
    let maxLocal = "";

    for (let k = 0; k < s.length; k++) {
        let left = k;
        let right = s.length - 1;

        while (left < right) {
            if (s[left] !== s[right]) {
                right--;
            } else if (s[left] === s[right]) {
                maxLocal += s[left];
                left++;
                right--;
            } else if (maxLocal.length > 0){
                right--;
                left--
            } else break
        }
        console.log(maxLocal)
    }
};

longestPalindrome("babad")