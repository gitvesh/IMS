// --- LOGIN PAGE LOGIC ---
if (document.getElementById('login-form')) {
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        const response = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });

        if (response.ok) {
            window.location.href = 'dashboard.html';
        } else {
            const data = await response.json();
            loginError.textContent = data.message || 'Invalid credentials';
        }
    });
}

// --- DASHBOARD PAGE LOGIC ---
if (document.getElementById('equipment-form')) {
    const equipmentForm = document.getElementById('equipment-form');
    const equipmentTableBody = document.querySelector('#equipment-table tbody');
    const equipmentError = document.getElementById('equipment-error');
    const equipmentCancelBtn = document.getElementById('equipment-cancel-btn');
    const equipmentSubmitBtn = document.getElementById('equipment-submit-btn');

    let editingId = null;

    async function fetchEquipment() {
        const response = await fetch('/equipment');
        const equipment = await response.json();
        renderEquipmentTable(equipment);
    }

    function renderEquipmentTable(equipment) {
        equipmentTableBody.innerHTML = '';
        equipment.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.name}</td>
                <td>${item.description}</td>
                <td>${item.quantity}</td>
                <td>$${item.price}</td>
                <td>${item.category}</td>
                <td>${item.brand}</td>
                <td>
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </td>
            `;
            // Edit button
            tr.querySelector('.edit-btn').onclick = () => {
                editingId = item.id;
                document.getElementById('equipment-id').value = item.id;
                document.getElementById('equipment-name').value = item.name;
                document.getElementById('equipment-description').value = item.description;
                document.getElementById('equipment-quantity').value = item.quantity;
                document.getElementById('equipment-price').value = item.price;
                document.getElementById('equipment-category').value = item.category;
                document.getElementById('equipment-brand').value = item.brand;
                equipmentSubmitBtn.textContent = 'Update Equipment';
                equipmentCancelBtn.style.display = 'inline-block';
            };
            // Delete button
            tr.querySelector('.delete-btn').onclick = async () => {
                if (confirm('Delete this equipment?')) {
                    await fetch(`/equipment/${item.id}`, { method: 'DELETE' });
                    fetchEquipment();
                }
            };
            equipmentTableBody.appendChild(tr);
        });
    }

    equipmentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        equipmentError.textContent = '';
        const id = document.getElementById('equipment-id').value;
        const name = document.getElementById('equipment-name').value;
        const description = document.getElementById('equipment-description').value;
        const quantity = document.getElementById('equipment-quantity').value;
        const price = document.getElementById('equipment-price').value;
        const category = document.getElementById('equipment-category').value;
        const brand = document.getElementById('equipment-brand').value;

        const payload = { name, description, quantity, price, category, brand };

        let response;
        if (editingId) {
            response = await fetch(`/equipment/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
        } else {
            response = await fetch('/equipment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
        }

        if (response.ok) {
            equipmentForm.reset();
            document.getElementById('equipment-id').value = '';
            editingId = null;
            equipmentSubmitBtn.textContent = 'Add Equipment';
            equipmentCancelBtn.style.display = 'none';
            fetchEquipment();
        } else {
            const data = await response.json();
            equipmentError.textContent = data.message || 'Error saving equipment';
        }
    });

    equipmentCancelBtn.addEventListener('click', () => {
        equipmentForm.reset();
        document.getElementById('equipment-id').value = '';
        editingId = null;
        equipmentSubmitBtn.textContent = 'Add Equipment';
        equipmentCancelBtn.style.display = 'none';
        equipmentError.textContent = '';
    });

    // Initial load
    fetchEquipment();
}