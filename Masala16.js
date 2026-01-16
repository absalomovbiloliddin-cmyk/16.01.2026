// Berilgan nums = [-2,1,-3,4,-1,2,1,-5,4] — maksimal subarray yig‘indisini toping.

function maxSubArray(nums) {
  let max = nums[0], curr = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    max = Math.max(max, curr);
  }
  return max;
}
console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]));