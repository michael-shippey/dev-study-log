export {};

const contacts = [
  { id: 1, name: "Ada", address: { city: "Boise", zip: "83702" }, tags: ["vip", "partner"], phone: "208-555-0101" },
  { id: 2, name: "Grace", address: { city: "Meridian" }, tags: [] },
  { id: 3, name: "Linus" },
  { id: 4, name: "Alan", address: null, visits: 0 },
];

// 1. Write describeContact(contact) that returns a template literal like:
//    "Ada (Boise)"
//    For contacts with no city, use "Unknown" via ?? and optional chaining.

function describeContact(contact) {
    const city = contact.address?.city ?? "Unknown";
    return `${contact.name} (${city})`;
}

// 2. Loop over all contacts and log describeContact for each. Nothing should crash.

for (const contact of contacts) {
    console.log(describeContact(contact));
}

// 3. Write getFirstTag(contact) that returns the first tag or "no tags",
//    using ?.[0] and ??.

function getFirstTag(contact) {
    return contact.tags?.[0] ?? "no tags";
}
for (const contact of contacts) {
    console.log(getFirstTag(contact));
}

// 4. Write getZip(contact) that returns the zip code or "N/A".
function getZip(contact) {
    return contact.address?.zip ?? "N/A";
}
// for (const contact of contacts) {
//     console.log(getZip(contact));
// }

// 5. Write a multi-line template literal that builds a text "card" for contacts[0]
//    with name, city, and phone on separate lines.

const card = `
Name: ${contacts[0].name}
City: ${contacts[0].address?.city ?? "Unknown"}
Phone: ${contacts[0].phone ?? "N/A"}
`;
console.log(card);

// 6. Alan has visits: 0. Write one line using || and one using ?? to default
//    visits to 5, log both, and write a comment explaining the difference.

// || (Logical OR) replaces any falsy value (0, "", false, null, undefined), so 0 visits became 5.
// ?? (Nullish Coalescing) only replaces null or undefined, so the real value 0 is kept.
const visits1 = contacts[3].visits || 5;
const visits2 = contacts[3].visits ?? 5;
console.log(visits1);  
console.log(visits2);  