// JavaScript DOM Basics – Part 1
// We'll write all of our code in this file during the session.
// Open the browser console (F12) to see the output.

console.log('dom.js is connected!');
// Task 1
console.log(document.URL);
console.log(document.forms[0]);
// Task 2
document.title = "My Shopping List";
// Task 3
const header = document.getElementById("main-header");
header.textContent = "My Shopping List";
// Task 4
header.style.backgroundColor = "navy";
// Task 5
const title = document.querySelector("h2");
title.innerHTML = "Add <strong>new</strong> items";
header.innerHTML = 'My List <span style="display:none">(secret)</span>';

console.log(header.textContent);
console.log(header.innerText);
// Task 7
const items = document.getElementsByClassName("list-group-item");
items[1].textContent = "Eggs";
// Task 8
for (let i = 0; i < items.length; i++) {
    items[i].style.color = "navy";
}
// Task 9
const listItems = document.getElementsByTagName("li");
console.log(listItems.length);
// Task 10
const input = document.querySelector("input[type='text']");
input.placeholder = "e.g. Milk";

const button = document.querySelector("input[type='submit']");
button.value = "Add";
// Task 11
const lastItem = document.querySelector("li:last-child");
lastItem.style.fontWeight = "bold";
// Task 12
const oddItems = document.querySelectorAll("li:nth-child(odd)");

oddItems.forEach(function(item) {
    item.style.backgroundColor = "lightgrey";
});
// Task 13 - Bonus
Array.from(items).forEach(function(item) {
    console.log(item.textContent);
});