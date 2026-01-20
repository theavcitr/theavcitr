const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path'); // Dosya yollarını bulmak için

const app = express();
// Render bize hangi portu verirse onu kullan, yoksa 3000
const PORT = process.env.PORT || 3000; 

app.use(cors());
app.use(express.json());

// HTML, CSS, JS dosyalarını sunucuya tanıtıyoruz (Burası kritik)
app.use(express.static(__dirname));

// Siteye girince index.html açılsın
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// GMAIL AYARLARI (Şifreni burada açık bırakma, aşağıda anlatacağım)
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER, // Render'dan çekecek
        pass: process.env.EMAIL_PASS  // Render'dan çekecek
    }
});

app.post('/send-email', (req, res) => {
    const { name, email, message } = req.body;
    
    const mailOptions = {
        from: 'Portfolyo İletişim',
        to: process.env.EMAIL_USER, // Senin mailin
        subject: `PORTFOLYO MESAJI: ${name}`,
        text: `Gönderen: ${name} (${email})\n\nMesaj:\n${message}`,
        replyTo: email
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            return res.status(500).json({ message: 'Hata oluştu.' });
        } else {
            return res.status(200).json({ message: 'Mesaj iletildi!' });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Sunucu çalışıyor... Port: ${PORT}`);
});