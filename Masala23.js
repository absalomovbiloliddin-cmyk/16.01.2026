// Berilgan s = "the sky is blue" — so‘zlar tartibini teskari qilib chiqaring.

const reverseWords = (s) => {
    return s.trim().split(/\s+/).reverse().join(" ");
};

console.log(reverseWords("the sky is blue"));