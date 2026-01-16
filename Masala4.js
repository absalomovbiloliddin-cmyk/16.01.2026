// Berilgan nums = [100,4,200,1,3,2] — eng uzun ketma-ket sonlar uzunligini aniqlang.

function longestConsecutive(nums) {
  const set = new Set(nums);
  let max = 0;

  for (let n of set) {
    if (!set.has(n - 1)) {
      let len = 1;
      while (set.has(n + len)) len++;
      max = Math.max(max, len);
    }
  }
  return max;
}
console.log(longestConsecutive([100,4,200,1,3,2]));