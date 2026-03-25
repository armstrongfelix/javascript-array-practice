/*
Create an array called `prices` with values `200, 450, 130, 880, 300`. Use a `for` loop to print each price with the text `"Price: "` in front of it.

Example output:

```
Price: 200
Price: 450
```
*/

let prices = [200, 450, 130, 880, 300];
for (let i = 0; i < prices.length; i++) {
  console.log(`Price: ${prices[i]}`);
}
