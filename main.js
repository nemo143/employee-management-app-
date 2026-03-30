// Navigate
function goToPage(page) {
    window.location.href = page;
}

// Save Contact
function saveContact(event) {
    event.preventDefault();

    let contact = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        department: document.getElementById("department").value,
        position: document.getElementById("position").value
    };

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    contacts.push(contact);

    localStorage.setItem("contacts", JSON.stringify(contacts));

    alert("Employee Added!");
    window.location.href = "view-contacts.html";
}

// Load Contacts
if (document.getElementById("tableBody")) {
    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    let table = document.getElementById("tableBody");

    contacts.forEach((c, index) => {
        let row = `
        <tr>
            <td>${c.name}</td>
            <td>${c.email}</td>
            <td>${c.phone}</td>
            <td>${c.department}</td>
            <td>
                <button onclick="viewDetails(${index})">Details</button>
                <button onclick="editContact()">Edit</button>
                <button onclick="deleteContact(${index})">Delete</button>
            </td>
        </tr>
        `;
        table.innerHTML += row;
    });
}

// Buttons functionality
function viewDetails(index) {
    let contacts = JSON.parse(localStorage.getItem("contacts"));
    let c = contacts[index];

    alert(
        "Name: " + c.name +
        "\nEmail: " + c.email +
        "\nPhone: " + c.phone +
        "\nDepartment: " + c.department +
        "\nPosition: " + c.position
    );
}

function editContact() {
    alert("Edit functionality coming soon!");
}

function deleteContact(index) {
    if (confirm("Are you sure you want to delete?")) {
        let contacts = JSON.parse(localStorage.getItem("contacts"));
        contacts.splice(index, 1);
        localStorage.setItem("contacts", JSON.stringify(contacts));
        location.reload();
    }
}