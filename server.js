const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post('/api/book', (req, res) => {
    const bookings = JSON.parse(fs.readFileSync('bookings.json'));
    const newBooking = { id: Date.now(), ...req.body };

    bookings.push(newBooking);
    fs.writeFileSync('bookings.json', JSON.stringify(bookings, null, 2));

    res.json({ success: true, message: 'تم حفظ الحجز بنجاح!' });
});

app.get('/api/bookings', (req, res) => {
    const bookings = JSON.parse(fs.readFileSync('bookings.json'));
    res.json(bookings);
});

app.delete('/api/bookings/:id', (req, res) => {
    let bookings = JSON.parse(fs.readFileSync('bookings.json'));
    bookings = bookings.filter(item => item.id != req.params.id);

    fs.writeFileSync('bookings.json', JSON.stringify(bookings, null, 2));
    res.json({ success: true });
});
// رابط /glowup يفتح الصفحة الرئيسية للموقع
app.get('/glowup', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// رابط /admin يفتح لوحة التحكم
app.get('/admin', (req, res) => {
    res.sendFile(__dirname + '/admin.html');
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

