// Berilgan nums = [2,1,2,4,3] — har bir element uchun next greater elementni aniqlang.

const nextGreaterElement = (nums) => {
    return nums.map((n, i) => {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[j] > n) return nums[j];
        }
        return -1;
    });
};

console.log(nextGreaterElement([2, 1, 2, 4, 3]));