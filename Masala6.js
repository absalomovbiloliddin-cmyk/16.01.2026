// Berilgan s = "abcabcbb" — takrorlanmagan eng uzun substring uzunligini toping.

function longestSubstring(s) {
  let set = new Set(), left = 0, max = 0;
  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left++]);
    }
    set.add(s[right]);
    max = Math.max(max, set.size);
  }
  return max;
}
console.log(longestSubstring("abcabcbb"));