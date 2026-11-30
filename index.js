const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let data = [];

app.post('/track/:app', (req, res) => {
    const appName = req.params.app;
    const { ComputerName, UserName, IPAddress } = req.body;
    data.push({ appName, ComputerName, UserName, IPAddress });
    res.send('Data received');
});

app.post('/new/:app', (req, res) => {
    const appName = req.params.app;
    const { ComputerName, UserName, IPAddress } = req.body;
    // Xử lý ứng dụng mới xuất hiện
    res.send('New app detected');
});

app.get('/apps', (req, res) => {
    res.json(data);
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
