// Traditional
function add(a, b) {
  return a + b;
}

// Arrow function
const addArrow = (a, b) => {
  return a + b;
};

// Short form: one expression, implicit return
const addShort = (a, b) => a + b;

// One parameter: parentheses optional
const double = n => n * 2;

// Returning an object literal: wrap it in parentheses
const makeContact = (name, city) => ({ name, city });

const contacts = [
  { id: 1, name: "Ada", city: "Boise" },
  { id: 2, name: "Grace", city: "Meridian" },
  { id: 3, name: "Linus", city: "Boise" },
];

// 1. Write an arrow function getName that takes a contact and returns its name.
const getName = (contact) => contact.name;

// 2. Write an arrow function isInBoise that takes a contact and returns true/false.
const isInBoise = (contact) => contact.city === "Boise";

// 3. Write an arrow function makeGreeting(name) that returns "Hello, <name>!"
const makeGreeting = (name) => "Hello, " + name + "!";

// 4. Try to reassign a const variable and read the error message.
// const greeting = "Hello, world!"; 
// greeting = "Hi, world!"; // This will cause an error

// 5. Use let to write a counter that goes from 1 to 5 in a for loop.
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

console.log(getName(contacts[0]));
console.log(isInBoise(contacts[1]));
console.log(makeGreeting("Ada"));