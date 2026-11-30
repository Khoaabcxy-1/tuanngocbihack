const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

// Lưu dữ liệu vào file apps.json
let appsData;
try {
    appsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'apps.json')));
} catch (error) {
    appsData = [];
}

// Middleware để parse dữ liệu JSON trong body của yêu cầu POST
app.use(bodyParser.text({ type: 'application/json' }));
app.use(bodyParser.json());

// Gửi dữ liệu đến server
app.post('/track', (req, res) => {
    try {
        const data = req.body;
        // Lưu dữ liệu vào file apps.json
        appsData.push(data);
        fs.writeFileSync(path.join(__dirname, 'apps.json'), JSON.stringify(appsData));

        res.send('Data received');
    } catch (error) {
        console.error('Error parsing JSON:', error);
        res.status(400).send('Invalid JSON');
    }
});

// Trả về danh sách ứng dụng đã gửi đến server
app.get('/apps', (req, res) => {
    res.json(appsData);
});

// Khởi động server trên port 3000
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
