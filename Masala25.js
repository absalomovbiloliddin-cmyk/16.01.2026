// Berilgan matrix = [[1,2,3],[4,5,6],[7,8,9]] — har bir qatordagi eng katta elementlarni aniqlang.

const maxInRows = (matrix) => {
    return matrix.map(row => Math.max(...row));
};

console.log(maxInRows([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));