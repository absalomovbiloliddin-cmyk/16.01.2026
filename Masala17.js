// Berilgan nums = [1,2,3,4] — har bir element uchun o‘zidan tashqari barcha elementlar ko‘paytmasini hisoblang.

function productExceptSelf(nums) {
  let res = Array(nums.length).fill(1);
  let left = 1, right = 1;

  for (let i = 0; i < nums.length; i++) {
    res[i] *= left;
    left *= nums[i];
    res[nums.length - 1 - i] *= right;
    right *= nums[nums.length - 1 - i];
  }
  return res;
}
console.log(productExceptSelf([1,2,3,4]));