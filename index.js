const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');

// Lưu dữ liệu vào file apps.json
let appsData;
try {
    appsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'apps.json')));
} catch (error) {
    appsData = [];
}

// Gửi dữ liệu đến server
app.post('/track', (req, res) => {
    let data;
    try {
        data = JSON.parse(req.body);
    } catch (error) {
        res.status(400).send('Invalid JSON');
        return;
    }

    // Lưu dữ liệu vào file apps.json
    appsData.push(data);
    fs.writeFileSync(path.join(__dirname, 'apps.json'), JSON.stringify(appsData));

    res.send('Data received');
});

// Trả về danh sách ứng dụng đã gửi đến server
app.get('/apps', (req, res) => {
    res.json(appsData);
});

// Khởi động server trên port 3000
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
