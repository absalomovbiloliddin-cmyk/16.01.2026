// Berilgan nums = [3,2,1,5,6,4], k = 2 — k-chi eng katta elementni toping.

const findKthLargest = (nums, k) => {
    nums.sort((a, b) => b - a);
    return nums[k - 1];
};

console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2));