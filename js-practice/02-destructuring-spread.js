/*
  // Object destructuring pulls properties into variables:
  const contact = { id: 1, name: "Ada", city: "Boise", email: "ada@example.com" };

  const { name, city } = contact;               // name = "Ada", city = "Boise"
  const { email: contactEmail } = contact;      // rename while destructuring
  const { phone = "none" } = contact;           // default value if missing

  // In function parameters (very common in React)
  const describe = ({ name, city }) => `${name} lives in ${city}`;

  // Array destructuring goes by position:
  const [first, second] = ["a", "b", "c"];      // first = "a", second = "b"
  const [head, ...rest] = [1, 2, 3, 4];         // head = 1, rest = [2, 3, 4]

  // Spread (...) copies and combines:
  const updated = { ...contact, email: "new@example.com" };  // copy with one change
  const merged = [...listA, ...listB];                       // combine arrays
  const withNew = [...listA, newItem];                       // add without mutating


  // Spread makes a shallow copy and leaves the original unchanged.
  // React state updates rely on this pattern, so it's worth getting comfortable with.
*/

const contacts = [
  { id: 1, name: "Ada", city: "Boise", email: "ada@example.com" },
  { id: 2, name: "Grace", city: "Meridian", email: "grace@example.com" },
  { id: 3, name: "Linus", city: "Boise" },
];

// 1. Destructure name and city from contacts[0] into variables and log them.
const { name, city } = contacts[0];
console.log(name, city); // Ada Boise
    
// 2. Write an arrow function formatContact that destructures name and city
//    in its parameter list and returns "Ada - Boise".
const formatContact = ({ name, city }) => `${name} - ${city}`;

console.log(formatContact(contacts[0])); // Ada - Boise

// 3. Destructure phone from contacts[0] with a default value of "N/A".
const { phone = "N/A" } = contacts[0];

console.log(phone); // N/A

// 4. Write updateEmail(contact, newEmail) that returns a NEW object with the
//    email changed, without modifying the original. Verify the original is unchanged.
const updateEmail = (contact, newEmail) => ({ ...contact, email: newEmail });
const updatedAda = updateEmail(contacts[0], "ada@new.com");

console.log(updatedAda.email);   // ada@new.com
console.log(contacts[0].email);  // ada@example.com (original unchanged)

// 5. Write addContact(list, newContact) that returns a NEW array with the
//    contact added at the end. Verify the original array's length didn't change.
const addContact = (list, newContact) => [...list, newContact];
const bigger = addContact(contacts, { id: 4, name: "Alan", city: "Nampa" });

console.log(bigger.length);   // 4
console.log(contacts.length); // 3 (original unchanged)

// 6. Use array destructuring with rest to get the first contact and the
//    remaining contacts: const [first, ...others] = contacts;
const [first, ...others] = contacts;

console.log(first.name);   // Ada
console.log(others.length); // 2