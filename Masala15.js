// Berilgan nums = [1,3,5,7,9], target = 7 — binary search orqali target mavjudligini aniqlang.

function binarySearch(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    let m = Math.floor((l + r) / 2);
    if (nums[m] === target) return true;
    nums[m] < target ? l = m + 1 : r = m - 1;
  }
  return false;
}
console.log(binarySearch([1,3,5,7,9], 7));