// Berilgan s = "anagram", t = "nagaram" — ikki string anagram ekanini aniqlang.

function isAnagram(s, t) {
  return s.split('').sort().join('') === t.split('').sort().join('');
}
console.log(isAnagram("anagram", "nagaram"));
