/**
 * Alert Service — sends email to trusted contacts when risk = HIGH
 */
const nodemailer = require('nodemailer');
const Contact = require('../models/Contact');
const User = require('../models/User');

let transporter = null;
if (process.env.GMAIL_USER && process.env.GMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_PASS },
  });
}

async function sendAlertIfNeeded(userId, risk) {
  try {
    const user = await User.findById(userId);
    if (!user || !user.alertEnabled || !user.consentGiven) return;

    const contacts = await Contact.find({ userId, alertEnabled: true, email: { $ne: '' } });
    if (!contacts.length) return;

    for (const contact of contacts) {
      if (!contact.email) continue;
      const subject = `Saathi Alert: ${user.name} may need your support`;
      const html = `
        <div style="font-family: sans-serif; padding: 20px; background: #f9f9f9; border-radius: 8px;">
          <h2 style="color: #6c47ff;">Saathi — Loneliness Support App</h2>
          <p>Dear ${contact.name},</p>
          <p>Your ${contact.relationship.toLowerCase()} <strong>${user.name}</strong> may be feeling lonely or isolated lately.</p>
          <p>Our AI companion has noticed some signs that suggest they may benefit from a friendly check-in from you.</p>
          <p style="background: #fff3cd; padding: 10px; border-radius: 4px; border-left: 4px solid #ffc107;">
            <strong>What you can do:</strong> Give them a quick call, send a message, or plan a visit if possible.
          </p>
          <p style="color: #888; font-size: 12px;">This alert is sent with ${user.name}'s consent. No private conversations are shared.</p>
          <p>With care,<br/><strong>Saathi Team 💙</strong></p>
        </div>
      `;
      if (transporter) {
        await transporter.sendMail({ from: process.env.GMAIL_USER, to: contact.email, subject, html });
        console.log(`📧 Alert sent to ${contact.email}`);
      } else {
        console.log(`[MOCK ALERT] Would send email to ${contact.email} for user ${user.name}`);
      }
    }
  } catch (err) {
    console.error('Alert service error:', err.message);
  }
}

module.exports = { sendAlertIfNeeded };
