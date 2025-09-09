
    let contacts = [];
    let editIndex = -1;

    function renderContacts() {
      const list = document.getElementById("contactList");
      list.innerHTML = "";

      contacts.forEach((contact, index) => {
        const li = document.createElement("li");
        li.className = "flex justify-between items-center bg-purple-100 p-3 rounded-xl";

        li.innerHTML = `
          <div>
            <p class="font-semibold text-purple-900">${contact.name}</p>
            <p class="text-gray-700">${contact.number}</p>
          </div>
          <div class="space-x-2">
            <button onclick="editContact(${index})"
              class="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 glow">Edit</button>
            <button onclick="deleteContact(${index})"
              class="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 glow">Delete</button>
          </div>
        `;
        list.appendChild(li);
      });
    }

    function showMessage(msg, type="error") {
      const messageEl = document.getElementById("message");
      messageEl.textContent = msg;
      if (type === "error") {
        messageEl.className = "text-center mt-2 text-red-400 font-medium";
      } else {
        messageEl.className = "text-center mt-2 text-green-400 font-medium";
      }
      setTimeout(() => messageEl.textContent = "", 2500);
    }

    function addOrSaveContact() {
      const name = document.getElementById("name").value.trim();
      const number = document.getElementById("number").value.trim();
      const btn = document.getElementById("submitBtn");

      if (!name || !number) {
        showMessage("Please enter both name and number.", "error");
        return;
      }

      if (editIndex === -1) {
        contacts.push({ name, number });
        showMessage(" Contact added successfully!", "success");
      } else {
        contacts[editIndex] = { name, number };
        showMessage(" Contact updated successfully!", "success");
        editIndex = -1;
        btn.textContent = "Add Contact";
        btn.classList.remove("bg-green-600", "hover:bg-green-700");
        btn.classList.add("bg-cyan-600", "hover:bg-cyan-700");
      }

      document.getElementById("name").value = "";
      document.getElementById("number").value = "";
      renderContacts();
    }

    function editContact(index) {
      const contact = contacts[index];
      document.getElementById("name").value = contact.name;
      document.getElementById("number").value = contact.number;
      editIndex = index;

      const btn = document.getElementById("submitBtn");
      btn.textContent = "Save Contact";
      btn.classList.remove("bg-cyan-600", "hover:bg-cyan-700");
      btn.classList.add("bg-green-600", "hover:bg-green-700");
    }

    function deleteContact(index) {
      contacts.splice(index, 1);
      renderContacts();
      showMessage(" Contact deleted.", "success");
    }
 