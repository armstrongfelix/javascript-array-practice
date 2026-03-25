/*
**Question 15**

Create an array called `marks` with values `40, 55, 72, 88, 63`. Use a `for` loop to count how many marks are greater than `60`. Print the count.
*/
let marks = [40, 55, 72, 88, 63];
let count = 0;
for (let i = 0; i < marks.length; i++) {
  if (marks[i] > 60) {
    count++;
  }
}
console.log(count);
