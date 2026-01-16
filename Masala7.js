// Berilgan nums = [0,1,0,3,12] — barcha 0 larni oxiriga suring va qolgan tartibni saqlang.

function moveZeroes(nums) {
  let idx = 0;
  for (let n of nums) if (n !== 0) nums[idx++] = n;
  while (idx < nums.length) nums[idx++] = 0;
  return nums;
}
console.log(moveZeroes([0,1,0,3,12]));