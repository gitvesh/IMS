const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

const adminCredentials = { username: 'bhumika', password: '240206' };
let equipmentData = [];

const loadEquipmentData = () => {
    if (fs.existsSync('data.json')) {
        const data = fs.readFileSync('data.json');
        equipmentData = JSON.parse(data);
    }
};

const saveEquipmentData = () => {
    fs.writeFileSync('data.json', JSON.stringify(equipmentData, null, 2));
};

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === adminCredentials.username && password === adminCredentials.password) {
        res.status(200).json({ message: 'Login successful' });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

app.get('/equipment', (req, res) => {
    res.json(equipmentData);
});

app.post('/equipment', (req, res) => {
    const newEquipment = req.body;
    newEquipment.id = Date.now().toString();
    equipmentData.push(newEquipment);
    saveEquipmentData();
    res.status(201).json(newEquipment);
});

app.put('/equipment/:id', (req, res) => {
    const { id } = req.params;
    const index = equipmentData.findIndex(e => e.id === id);
    if (index !== -1) {
        equipmentData[index] = { ...equipmentData[index], ...req.body, id };
        saveEquipmentData();
        res.json(equipmentData[index]);
    } else {
        res.status(404).json({ message: 'Equipment not found' });
    }
});

app.delete('/equipment/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = equipmentData.length;
    equipmentData = equipmentData.filter(e => e.id !== id);
    if (equipmentData.length < initialLength) {
        saveEquipmentData();
        res.status(204).send();
    } else {
        res.status(404).json({ message: 'Equipment not found' });
    }
});

loadEquipmentData();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});