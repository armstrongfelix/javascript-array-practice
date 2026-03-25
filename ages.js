/*
**Question 18**

Create an array called `ages` with values `12, 17, 21, 15, 19, 30`. Use a `for` loop to print only the ages that are `18` or above.
*/
let ages = [12, 17, 21, 15, 19, 30];
for (let i = 0; i < ages.length; i++) {
  if (ages[i] >= 18) {
    console.log(ages[i]);
  }
}
