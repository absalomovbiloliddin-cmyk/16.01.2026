// Berilgan nums = [1,2,3,4,5,6,7], k = 3 — arrayni o‘ng tomonga k marta aylantiring.

function rotate(nums, k) {
  k %= nums.length;
  return nums.slice(-k).concat(nums.slice(0, -k));
}
console.log(rotate([1,2,3,4,5,6,7], 3));