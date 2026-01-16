// Berilgan height = [1,8,6,2,5,4,8,3,7] — maksimal suv sig‘imini hisoblang.

const maxArea = (height) => {
    let left = 0;
    let right = height.length - 1;
    let max = 0;

    while (left < right) {
        let h = Math.min(height[left], height[right]);
        let w = right - left;
        max = Math.max(max, h * w);

        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    return max;
};

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));