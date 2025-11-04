const add = require("./add");

console.log("Testing add function...");
console.log("add(2, 3) =", add(2, 3));
console.log("add(-1, 1) =", add(-1, 1));
console.log("add(0, 0) =", add(0, 0));
console.log("add(10.5, 2.5) =", add(10.5, 2.5));

if (add(2, 3) === 5 && add(-1, 1) === 0) {
  console.log("✓ All tests passed!");
} else {
  console.log("✗ Some tests failed!");
}