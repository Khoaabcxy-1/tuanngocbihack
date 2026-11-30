const express = require('express');
const app = express();
const bodyParser = require('body-parser');

app.use(bodyParser.json());

app.post('/connect', (req, res) => {
    const id = req.body.id;
    const password = req.body.password;

    // Xử lý thông tin kết nối

    res.json({
        status: 'success'
    });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
