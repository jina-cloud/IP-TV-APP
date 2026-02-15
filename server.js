const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'channels.json');
const USER_DATA_FILE = path.join(__dirname, 'user.json');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
    const initialData = [
        { id: 1, name: "Channel One", category: "Local (Sri Lankan)", image: "https://via.placeholder.com/150", status: "01 – Channel One" },
        { id: 2, name: "Rupavahini", category: "Local (Sri Lankan)", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2D9EaWw5WqnZtjlwmN4rEHNSh8I015QJxNExmKERqP7yiXv1XEvVsLS7dwH8ac_l0XEytle3xncYwFiiffcPQ4ez1wQrNgB9nmjOGRRQ80bHsfHTbCHpQikMeWP7Gh7E2HgwQ0KLom_EdtQEIVa-XKVPGhGvp0Ia5gVHvYJZ0Wi_JUtNclv5XnHWa1lR1gnHnWIww6zLX1GHddxvP_8-VspifwTKWb8TCEMRLngS9NsgYdtq7nI1PEv9-Sje1Vdh6SKBGhhIL3Is", status: "Main News @ 8:00 PM" },
        { id: 3, name: "TV Derana", category: "Local (Sri Lankan)", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp-oSr-mq6BRESnjwPpBPIc4h2av57sghC8vw1K08bcgwsLTpRvfq8t68bqpXlIcDKwgVFgrQBE17ep0nuTOJYhgJt-0sB-sA4DsFj_lgQIM1rFO1F_OffeeXFx8_U2sA9mr2ZBfY-pl9v3CCdhVOmioF6vrNTVwwZI-mJDpFx8oB47oyl0WjbhUbDCKz5juFUc5AhzfL6ecnDAopKJQk2DFHE06lmogIyqtNmVSuKNFTW5_1Jp8GZbyHaEWSPsyvKtvN6yMZOcmU", status: "Chaya (S02 E12)" }
    ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
}

// Initialize user data file if it doesn't exist
if (!fs.existsSync(USER_DATA_FILE)) {
    const initialUser = {
        name: "Samantha G.",
        handle: "samantha_premium",
        email: "samantha@example.com",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiehspysukxexX7XQ7p7u2XdLYwX1DHmUnbKF7Rc_4dUIfQLGlrwgIGMI0azHoT4XY7_1MN4VERj-8wc9QaGeMnhGImjMhq7u53Bz4iiHcb0shGKPajKsguSKP8V1dZ4x70ZzIfsx0qzysaK2zqs8NUsUA1LBQGGt1Sh5k7r6nfd9ygOYUgmVht5mf1bXjSudKxRvBpWMuvBbV3_8qd4Hkb9H_B9UMDCJn4LGjylyPVa6amqqNCd-ZQYNuUaH2kPIUAQUeMd_Lf5M"
    };
    fs.writeFileSync(USER_DATA_FILE, JSON.stringify(initialUser, null, 2));
}

// Routes
app.get('/api/channels', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    res.json(data);
});

app.post('/api/channels', (req, res) => {
    console.log('POST /api/channels', req.body);
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    const newChannel = {
        id: Date.now(),
        ...req.body
    };
    data.push(newChannel);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.status(201).json(newChannel);
});

app.put('/api/channels/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`PUT /api/channels/${id}`, req.body);
    let channels = JSON.parse(fs.readFileSync(DATA_FILE));
    const index = channels.findIndex(c => parseInt(c.id) === id);
    if (index !== -1) {
        channels[index] = { ...channels[index], ...req.body, id: id }; // Ensure ID remains the same
        fs.writeFileSync(DATA_FILE, JSON.stringify(channels, null, 2));
        res.json(channels[index]);
    } else {
        console.error(`Channel ${id} not found for update`);
        res.status(404).json({ error: 'Channel not found' });
    }
});

app.delete('/api/channels/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`DELETE /api/channels/${id}`);
    let data = JSON.parse(fs.readFileSync(DATA_FILE));
    const initialLength = data.length;
    data = data.filter(channel => parseInt(channel.id) !== id);

    if (data.length < initialLength) {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        res.status(204).send();
    } else {
        console.error(`Channel ${id} not found for deletion`);
        res.status(404).json({ error: 'Channel not found' });
    }
});

// User Routes
app.get('/api/user', (req, res) => {
    const data = JSON.parse(fs.readFileSync(USER_DATA_FILE));
    res.json(data);
});

app.post('/api/user', (req, res) => {
    const data = req.body;
    fs.writeFileSync(USER_DATA_FILE, JSON.stringify(data, null, 2));
    res.json(data);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
