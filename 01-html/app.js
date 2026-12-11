// 1. Data: our contacts live in an array of objects (later this comes from a database)
const contacts = [
  { name: "Priya Shah", email: "priya@acme.com", company: "Acme Ltd" },
  { name: "Tom Baker", email: "tom@globex.co.uk", company: "Globex" },
];

// 2. Grab elements from the page (the DOM)
const list = document.getElementById("contact-list");
const form = document.getElementById("contact-form");

// 3. A function that draws the table from the data
function renderContacts() {
  list.innerHTML = ""; // clear old rows

  for (const contact of contacts) {
    const row = document.createElement("tr");

    for (const value of [contact.name, contact.email, contact.company]) {
      const cell = document.createElement("td");
      // SECURITY: textContent treats input as plain text, never as HTML.
      // Using innerHTML with user input would allow XSS attacks.
      cell.textContent = value;
      row.appendChild(cell);
    }

    list.appendChild(row);
  }
}

// 4. Events: run code when the user submits the form
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const formData = new FormData(form);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();

  if (!name || !email) return; // basic validation

  contacts.push({ name, email, company: "—" });
  renderContacts();
  form.reset();
});

// 5. Draw the table when the page loads
renderContacts();
