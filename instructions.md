**Objective:** Create a simple program that demonstrates the use of the spread operator in JavaScript.

## Steps
1. Create two arrays named `fruits` and `vegetables` containing some fruit and vegetable names respectively.
```javascript
const fruits = ['apple', 'banana', 'orange'];
const vegetables = ['carrot', 'broccoli', 'spinach'];
```

2. Use the spread operator to create a third array named `food` containing elements from both `fruits` and `vegetables`.
```javascript
const food = [...fruits, ...vegetables];
```

3. Use a `for of loop` to iterate over the `food` array.
```javascript
for (const item of food) {
```

4. Inside the loop, use `template literals` and `console.log` to display each element of the `food` array.
```javascript
  console.log(`Item: ${item}`);
}
```

5. Now run the code to see the outputs.
```
Output:
Item: apple
Item: banana
Item: orange
Item: carrot
Item: broccoli
Item: spinach
```

<details>
<summary>Full Code</summary>

```javascript
const fruits = ['apple', 'banana', 'orange'];
const vegetables = ['carrot', 'broccoli', 'spinach'];

const food = [...fruits, ...vegetables];

for (const item of food) {
  console.log(`Item: ${item}`);
}
```
</details>
