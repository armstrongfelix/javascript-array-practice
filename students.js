/*
Create an array called `students` with five names. Use a `for` loop to print each name along with its position number (starting from 1, not 0).

Example output:

```
1. Tunde
2. Amaka
```
*/
let Students = ["josh", "Emma", "Samuel", "Ify", "Felix"];
for (let i = 0; i < Students.length; i++) {
  console.log(`${i + 1}. ${Students[i]}`);
}
