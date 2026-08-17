# Short Response Questions

Answer the following questions in 2-4 sentences each. Be specific and use vocabulary from the lessons. Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

## Question 1: Loading JavaScript

Examine the HTML code below:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Button Clicker</title>
    <link rel="stylesheet" href="style.css" />
    <script src="index.js"></script>
  </head>
  <body>
    <h1>Button Clicker</h1>
    <button id="my-button">Click Me!</button>
  </body>
</html>
```

In the `index.js` file, they have the code:

```js
document.querySelector('#my-button').style.color = 'red';
```

But an error is thrown.

1. What is the error (be specific)?
2. Why does this error occur?
3. What can be done to fix it?

**Your Answer:**

1. You get a `TypeError` in the console because `document.querySelector('#my-button').style.color = 'red';` is returning `null`, so trying to set `.style.color` on `null` messes things up. 

2. The `<script>` tag sitting in the `<head>` loads and runs before the `<body>` even exists. This causes `index.js` to run the querySelector that hasn't been created yet which results in a TypeError. 

3. We can move the `<script>` tag out of the `<head>` and place it right before closing the `<body>` tag. That way the HTML is fully passed in the DOM before your js runs.

## Question 2: event.target vs event.currentTarget

Consider this HTML:

```html
<div id='button-container'>
  <button>Click Me</button>
</div>
```

And this JavaScript:

```js
const div = document.querySelector('#button-container');
div.addEventListener('click', (event) => {
  console.log(event.target);
  console.log(event.currentTarget);
});
```

When a user clicks the button, both `event.target` and `event.currentTarget` are logged. Explain what each property represents in this scenario and why they might be different.

**Your Answer:**

- `event.target` was the element that was **clicked**, in this case the `<button>` is what the user directly clicked on.
- `event.currentTarget` refers to the element that is listening for the event. In this case the `#button-container` div, not the button itself.

## Question 3: Creating Elements Dynamically

Look at the JavaScript code below that is attempting to create a product card dynamically and add it to the body.

```js
const product = {
  name: 'iPhone 17',
  price: 1099.99,
  img: './images/iphone17.png'
}

/* Desired structure: 
<div>
  <img src="./images/iphone17.png">
  <h3>iPhone 17</h3>
  <p>$1099.99</p>
</div>
*/

const productCard = document.createElement('div');
const productImage = document.createElement('img');
const productName = document.createElement('h3');
const productPrice = document.createElement('p');

productImage.src = product.img;
productName.textContent = product.name;
productPrice.textContent = `$${product.price}`;

document.body.append(productCard);
```

However, when the page loads and the code is executed, the user isn't able to see the image, product name or product price. What is the issue with this code?

**Your Answer:**

- The only thing that exists in the file is `<div>`. In order to get the `img`, `h3`, and `p` you will need to append them inside the **product card**.

## Question 4: Event Delegation and event.target.closest()

Consider this HTML:

```html
<ul id="todo-list">
  <li id="todo-1">
    <p class='description'>Walk the dog</p>
    <p class='is-complete'>✅</p>
  </li>
  <li id="todo-2">
    <p class='description'>Take out the trash</p>
    <p class='is-complete'>❌</p>
  </li>
  <li id="todo-3">
    <p class='description'>Wash the dishes</p>
    <p class='is-complete'>❌</p>
  </li>
</ul>
```

And this JavaScript:

```js
const todoList = document.querySelector('#todo-list');
todoList.addEventListener('click', (event) => {
  const clickedLi = event.target.closest('li');

  if (!clickedLi) return;

  clickedLi.querySelector('.is-complete').textContent = "✅";
});
```

1. What is the name for this approach to event handling? What is the alternative and why is this approach better?
2. Explain what the `event.target.closest('li')` method does and why it is essential to this approach.

**Your Answer:**

1. The name of this approach is “Event Delegation,” while the alternative is using individual event listeners. Event delegation is the better approach because, instead of adding a listener to each child element, we add one listener to the parent, and it still works for any items added later.
2. The `event.target.closest('li')` is essential to this approach because it walks up from whatever element was clicked, matching the nearest `li`. Without `.closest`, `event.target` could be any of the inner `<p>` tags, and you'd have no clear way to get to the parent `<li>` you would want to update. `closest()` handles that regardless of which child element was clicked. 

## Question 5: NodeList

Do some independent learning and reading about the `querySelectorAll()` method. Then, answer these questions:

1. What is the difference between `querySelectorAll()` and `querySelector()`. Give an example of when you would use `querySelectorAll()`.
2. What is the difference between a `NodeList` and an array? Why is it important to know this difference?

**Your Answer:**

1. The difference between both `querySelector's` is that `querySelectorAll()` selects all elements matching elements as a NodeList, while `querySelector()` returns the first match. You would use `querySelectorAll()` when you need to act on multiple elements, like adding a listener to every `todo-item`.

2. A `NodeList` is similar to an array but not a true array, because it can support `forEach()` and bracket notation but not methods like `.map()` or `.filter()`. This matters because calling those directly on a NodeList throws an error. You would first need to convert it first using spread operations. 