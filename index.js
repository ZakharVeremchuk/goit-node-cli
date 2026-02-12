let program = require("commander").program;
let listContacts = require("./contacts.js").listContacts;
let getContactById = require("./contacts.js").getContactById;
let removeContact = require("./contacts.js").removeContact;
let addContact = require("./contacts.js").addContact;

program
  .option("-a, --action <type>", "choose action")
  .option("-i, --id <type>", "user id")
  .option("-n, --name <type>", "user name")
  .option("-e, --email <type>", "user email")
  .option("-p, --phone <type>", "user phone");

program.parse();

const options = program.opts();

async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case "list":
      const contacts = await listContacts();
      console.log("--- List of Contacts ---");
      console.log(contacts);
      break;

    case "get":
      console.log("--- Get contact with id =" + id + " ---");
      const contact = await getContactById(id);
      console.log(contact);
      break;

    case "add":
      console.log("--- Add contact with name = " + name + " ---");
      const addedContact = await addContact(name, email, phone);
      console.log(addedContact);
      break;

    case "remove":
      const deletedContact = await removeContact(id);
      console.log("--- Removed contact with id = " + id + " ---");
      console.log(deletedContact);
      break;

    default:
      console.warn("\x1B[31m Unknown action type!");
  }
}

invokeAction(options);
