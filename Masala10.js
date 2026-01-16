// Berilgan s = "()[]{}" — qavslar to‘g‘ri yopilgan yoki yo‘qligini tekshiring.

function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (let c of s) {
    if (c in map) {
      if (stack.pop() !== map[c]) return false;
    } else stack.push(c);
  }
  return stack.length === 0;
}
console.log(isValid("()[]{}"));