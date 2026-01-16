// Berilgan nums = [1,1,1,2,2,3] — eng ko‘p takrorlangan elementni aniqlang.

function mostFrequent(nums) {
  const map = {};
  nums.forEach(n => map[n] = (map[n] || 0) + 1);
  return Object.keys(map).reduce((a, b) => map[a] > map[b] ? a : b);
}
console.log(mostFrequent([1,1,1,2,2,3]));
