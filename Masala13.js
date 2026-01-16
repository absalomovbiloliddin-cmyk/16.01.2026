// Berilgan nums = [1,2,3,2,1,4] — faqat bitta marta uchragan elementlarni qaytaring.

function uniqueElements(nums) {
  const map = {};
  nums.forEach(n => map[n] = (map[n] || 0) + 1);
  return nums.filter(n => map[n] === 1);
}
console.log(uniqueElements([1,2,3,2,1,4]));