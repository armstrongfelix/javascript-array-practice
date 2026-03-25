/*
**Question 14**

Create an array called `nums` with values `3, 7, 2, 9, 5`. Use a `for` loop to add all the numbers together and print the total.
*/
let nums = [3, 7, 2, 9, 5];
let total = 0;
for (let i = 0; i < nums.length; i++) {
  total += nums[i];
}
console.log(total);
