require('dotenv').config()
const nodemailer=require('nodemailer')

const transporter=nodemailer.createTransport({
    service:"gmail",
    auth: {
        user: "autocaabb@gmail.com",
        pass: "louoizqiekoeqcfr",
    },
})

transporter.verify(function(error, success) {
  if (error) {
    console.log('Invalid email or password:', error);
  } else {
    console.log('SMTP connection is ready');
  }
});

async function sendResetEmail(to, link) {
  await transporter.sendMail({
    to,
    subject: 'Password Reset Link',
    html: `<p>This is the mail for you auto cab account password reset</p>
    <a href="${link}"><button>Confirm Reset</button></a>`,
  });
}

module.exports={sendResetEmail}


// const nodemailer = require('nodemailer');

// async function sendResetEmail(to, link) {
//   // 1️⃣ Create a temporary Ethereal account
//   const testAccount = await nodemailer.createTestAccount();

//   // 2️⃣ Create transporter using Ethereal SMTP
//   const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: 'autocaabb@gmail.com',
//     pass: 'louoizqiekoeqcfr',  // <- Paste your 16-character app password here
//   },
// });

//   // 3️⃣ Send the email
//   const info = await transporter.sendMail({
//     from: `"No Reply" <${testAccount.user}>`,
//     to,
//     subject: 'Password Reset Link',
//     html: `<p>Click to reset your password:</p><a href="${link}">${link}</a>`,
//   });

//   // 4️⃣ Log preview URL (open in browser to see the email)
//   console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
// }

// module.exports = { sendResetEmail };
