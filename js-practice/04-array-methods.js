export {};

const contacts = [
  { id: 1, name: "Ada", city: "Boise", visits: 5, active: true },
  { id: 2, name: "Grace", city: "Meridian", visits: 2, active: false },
  { id: 3, name: "Linus", city: "Boise", visits: 9, active: true },
  { id: 4, name: "Alan", city: "Nampa", visits: 0, active: true },
  { id: 5, name: "Margaret", city: "Meridian", visits: 7, active: false },
];

// ---------- map ----------

// 1. Get an array of just the names.
const names = contacts.map(c => c.name);
console.log("1.", names);

// 2. New array of contacts with an added label field like "Ada (Boise)".
const labeled = contacts.map(c => ({ ...c, label: `${c.name} (${c.city})` }));
console.log("2.", labeled);

// ---------- filter ----------

// 3. Only the active contacts.
const activeContacts = contacts.filter(c => c.active === true);
console.log("3.", activeContacts);

// 4. Names of active contacts who live in Boise (filter, then map).
const activeBoiseNames = contacts.filter(c => c.active === true && c.city === "Boise").map(c => c.name);
console.log("4.", activeBoiseNames);

// ---------- find ----------

// 5. The contact with id 4, then what find returns for id 99.
const alan = contacts.find(c => c.id === 4);
const missing = contacts.find(c => c.id === 99); 
console.log("5.", alan, missing);

// ---------- reduce ----------

// 6. Total visits across all contacts. Starting value: 0.
const totalVisits = contacts.reduce((total, c) => total + c.visits, 0);
console.log("6.", totalVisits);

// 7. Group contacts by city. Starting value: {}. Remember to return the accumulator.
const byCity = contacts.reduce((acc, c) => {
  if (!acc[c.city]) {
    acc[c.city] = [];
  }
  acc[c.city].push(c);
  return acc;
}, {});
console.log("7.", JSON.stringify(byCity, null, 2));

// ---------- some / every ----------

// 8. Are any contacts inactive? Are all contacts in an Idaho city from this list?
const idahoCities = ["Boise", "Meridian", "Nampa"];
const anyInactive = contacts.some(c => !c.active);
const allInIdaho = contacts.every(c => idahoCities.includes(c.city));
console.log("8.", anyInactive, allInIdaho);

// ---------- sort ----------

// 9. Contacts sorted by visits, highest first, WITHOUT mutating the original.
//    Hint: copy first with [...contacts], then sort((a, b) => b.visits - a.visits)
const byVisits = [...contacts].sort((a, b) => b.visits - a.visits);
console.log("9. sorted:", byVisits.map(c => c.name));
// Expect: [ 'Linus', 'Margaret', 'Ada', 'Grace', 'Alan' ]
console.log("9b. original first:", contacts[0].name);

// ---------- challenge ----------

// 10. One chain: names of active contacts with more than 3 visits, sorted alphabetically.
//     Hint: filter, then map to names, then sort((a, b) => a.localeCompare(b))
const topActiveNames = contacts
  .filter(c => c.active === true && c.visits > 3)
  .map(c => c.name)
  .sort((a, b) => a.localeCompare(b));
console.log("10.", topActiveNames);