import { useState } from "react";

type Contact = {
  id: number;
  name: string;
  email: string;
};

// A small component that receives data through props
function ContactRow({ contact }: { contact: Contact }) {
  return (
    <li>
      <strong>{contact.name}</strong> ({contact.email})
    </li>
  );
}

export default function App() {
  // State: React re-renders whenever these change
  const [contacts, setContacts] = useState<Contact[]>([
    { id: 1, name: "Priya Shah", email: "priya@acme.com" },
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    // Never change state directly: create a NEW array (immutability)
    setContacts([...contacts, { id: Date.now(), name, email }]);
    setName("");
    setEmail("");
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>Mini CRM (React)</h1>
      <p>{contacts.length} contacts</p>

      <ul>
        {contacts.map((c) => (
          <ContactRow key={c.id} contact={c} />
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
    </main>
  );
}
