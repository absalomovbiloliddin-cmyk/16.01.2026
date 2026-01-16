// Berilgan nums = [3,4,-1,1] — yo‘q bo‘lgan eng kichik musbat sonni toping.

function firstMissingPositive(nums) {
  let set = new Set(nums);
  let i = 1;
  while (set.has(i)) i++;
  return i;
}
console.log(firstMissingPositive([3,4,-1,1]));
