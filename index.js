const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let data = [];

// Nhận dữ liệu từ PowerShell
app.post('/track', (req, res) => {
    const { ComputerName, UserName, IPAddress, Apps } = req.body;
    data.push({ ComputerName, UserName, IPAddress, Apps });
    res.send('Data received');
});

// Hiển thị dữ liệu đã nhận
app.get('/apps', (req, res) => {
    res.json(data);
});

// Hiển thị trang web mặc định (có thể xóa nếu không cần)
// app.get('/', (req, res) => {
//     res.send('Server running...');
// });

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
