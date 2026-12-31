// FindIt - Lost and Found Application

let items = JSON.parse(localStorage.getItem("finditItems")) || [];

function saveItems() {
    localStorage.setItem("finditItems", JSON.stringify(items));
}

// Create a form popup
function showForm(title, type) {
    const formHTML = `
        <div class="popup">
            <div class="popup-content">
                <button class="close-btn" onclick="closeForm()">X</button>
                <h2>${title}</h2>

                <form id="itemForm">
                    <input id="itemName" placeholder="Item Name" required>

                    <input id="category" placeholder="Category" required>

                    <textarea id="description"
                    placeholder="Item Description" required></textarea>

                    <input id="location" placeholder="Location" required>

                    <input id="date" type="date" required>

                    <input id="email" type="email"
                    placeholder="Your Email" required>

                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>`;

    document.body.insertAdjacentHTML("beforeend", formHTML);

    document.getElementById("itemForm").onsubmit = function(e) {
        e.preventDefault();

        const item = {
            id: Date.now(),
            name: document.getElementById("itemName").value,
            category: document.getElementById("category").value,
            description: document.getElementById("description").value,
            location: document.getElementById("location").value,
            date: document.getElementById("date").value,
            email: document.getElementById("email").value,
            type: type,
            status: "Available"
        };

        items.push(item);
        saveItems();

        alert("Item reported successfully!");
        closeForm();
        viewItems();
    };
}

function closeForm() {
    document.querySelector(".popup")?.remove();
}

// Report Lost Item
function reportLost() {
    showForm("Report Lost Item", "Lost");
}

// Report Found Item
function reportFound() {
    showForm("Report Found Item", "Found");
}

// View all items
function viewItems() {
    displayItems(items);
}

// Display items
function displayItems(list) {
    const container = document.getElementById("itemsList");

    container.innerHTML = "<h2>Reported Items</h2>";

    if (list.length === 0) {
        container.innerHTML += "<p>No items reported yet.</p>";
        return;
    }

    list.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        card.innerHTML = `
            <h3>${escapeHTML(item.name)}</h3>
            <p><b>Type:</b> ${item.type}</p>
            <p><b>Category:</b> ${escapeHTML(item.category)}</p>
            <p><b>Description:</b> ${escapeHTML(item.description)}</p>
            <p><b>Location:</b> ${escapeHTML(item.location)}</p>
            <p><b>Date:</b> ${escapeHTML(item.date)}</p>
            <p><b>Status:</b> ${item.status}</p>
            <button onclick="contactPerson(${item.id})">
                Contact
            </button>
            <button onclick="markReturned(${item.id})">
                Mark as Returned
            </button>
            <hr>
        `;

        container.appendChild(card);
    });
}

// Prevent user-entered text from being treated as HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Search items
function searchItems() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const filtered = items.filter(item =>
        item.name.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search)
    );

    displayItems(filtered);
}

// Contact person
function contactPerson(id) {
    const item = items.find(item => item.id === id);

    if (item) {
        alert("Contact the reporting person at: " + item.email);
    }
}

// Mark item as returned
function markReturned(id) {
    const item = items.find(item => item.id === id);

    if (item) {
        item.status = "Returned";
        saveItems();
        viewItems();
        alert("Item status updated to Returned!");
    }
}