const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public'));


app.get('/hello', (req, res) => {
    res.send('Hello Express JS');
});

const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

app.get('/user', (req, res) => {
    const {
        firstname = 'Matthew',
        lastname = 'Racco'
    } = req.query;
    res.json({ firstname, lastname});
});

app.post('/user/:firstname/:lastname', (req, res) => {
    const { firstname, lastname } = req.params;

    res.json({ firstname, lastname });
});

app.post('/users', (req, res) => {
    const users = req.body;
    res.json(users);
});
