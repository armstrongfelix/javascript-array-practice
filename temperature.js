/*
**Question 16**

Create an array called `temperatures` with values `30, 28, 35, 22, 31`. Use a `for` loop to find and print the highest temperature.
*/
let temperatures = [30, 28, 35, 22, 31];
let highest = temperatures[0];
for (let i = 0; i < temperatures.length; i++) {
  if (temperatures[i] > highest) {
    highest = temperatures[i];
  }
}
console.log(highest);
