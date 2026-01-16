// Berilgan s = "leetcode" — birinchi takrorlanmagan belgini toping.

function firstUniqueChar(s) {
  for (let c of s) {
    if (s.indexOf(c) === s.lastIndexOf(c)) return c;
  }
}
console.log(firstUniqueChar("leetcode"));
