// Berilgan nums = [1,1,1,2,2,3], k = 2 — eng ko‘p uchraydigan k ta elementni aniqlang.

const topKFrequent = (nums, k) => {
    let map = new Map();
    nums.forEach(n => map.set(n, (map.get(n) || 0) + 1));
    
    let sorted = [...map.entries()].sort((a, b) => b[1] - a[1]);
    
    return sorted.slice(0, k).map(item => item[0]);
};

console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));