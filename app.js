require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
app.use(express.json());

// Configuración del transporte reutilizable (COTS)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Endpoint principal
app.get('/', (req, res) => {
  res.send('📬 API de correo funcionando. Usa POST /send para enviar un correo.');
});

// Endpoint que usa el COTS (Nodemailer)
app.post('/send', async (req, res) => {
  const { to, subject, message } = req.body;

  try {
    const info = await transporter.sendMail({
      from: `"Sistema Demo" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text: message
    });

    res.json({ success: true, messageId: info.messageId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`🚀 Servidor en http://localhost:${process.env.PORT || 3000}`);
});
