/*
**Question 20**

Create an array called `team` with five player names. Use a `for` loop to print each player in this format:

```
Player 1: [name]
Player 2: [name]
```

Then after the loop, print the total number of players.
*/
let team = ["johnn", "jane", "happiness", "Felix", "Emma"];
for (let i = 0; i < team.length; i++) {
  console.log(`Player ${i + 1}: ${team[i]}`);
}
console.log(`Total number of players: ${team.length}`);
