// Berilgan nums = [4,3,2,7,8,2,3,1] — ikki marta takrorlangan elementlarni toping.

const findDuplicates = (nums) => {
    let counts = {};
    let duplicates = [];

    for (let num of nums) {
        counts[num] = (counts[num] || 0) + 1;
    }

    for (let num in counts) {
        if (counts[num] === 2) {
            duplicates.push(Number(num));
        }
    }
    return duplicates;
};

console.log(findDuplicates([4,3,2,7,8,2,3,1]));