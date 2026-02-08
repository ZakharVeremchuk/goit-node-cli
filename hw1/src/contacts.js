const fs = require("fs").promises;
const path = require("path");
const crypto = require("crypto");

const contactsPath = path.join(__dirname, "db", "contacts.json");

async function listContacts() {
  try {
    const data = await fs.readFile(contactsPath, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.log(err.message);
    return [];
  }
}

async function writeContactsToFile(data) {
  try {
    await fs.writeFile(contactsPath, data, "utf-8");
    console.log("File written successfully");
  } catch (err) {
    console.error("Error writing file:", err);
  }
}

async function getContactById(contactId) {
  const contacts = await listContacts();
  return contacts.find((contact) => contact.id === contactId) ?? null;
}

async function removeContact(contactId) {
  const contact = await getContactById(contactId);

  if (!contact) {
    return null;
  }

  const contacts = await listContacts();
  const updatedContacts = contacts.filter(
    (contact) => contact.id !== contactId,
  );
  writeContactsToFile(JSON.stringify(updatedContacts));

  return contact;
}

async function addContact(name, email, phone) {
  const contacts = await listContacts();
  const newContact = { id: crypto.randomUUID(), name, email, phone };
  
  contacts.push(newContact);
  await writeContactsToFile(JSON.stringify(contacts, null, 2));
  
  return newContact;
}

module.exports = {
  listContacts,
  getContactById,
  removeContact,
  addContact,
};
