// A "type" describes the shape of an object
type Role = "OWNER" | "ADMIN" | "MEMBER"; // a union: only these 3 values allowed

type Contact = {
  id: number;
  name: string;
  email: string;
  company?: string; // ? means optional
};

type User = {
  name: string;
  role: Role;
};

const contacts: Contact[] = [
  { id: 1, name: "Priya Shah", email: "priya@acme.com", company: "Acme Ltd" },
  { id: 2, name: "Tom Baker", email: "tom@globex.co.uk" },
];

// Parameters and return values have types too
function findContact(list: Contact[], id: number): Contact | undefined {
  return list.find((c) => c.id === id);
}

function canDelete(user: User): boolean {
  return user.role === "OWNER" || user.role === "ADMIN";
}

const found = findContact(contacts, 2);
// found might be undefined, so TypeScript forces us to check
console.log(found ? found.name : "Not found");

const me: User = { name: "Rutuja", role: "OWNER" };
console.log("Can delete?", canDelete(me));