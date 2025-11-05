import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const { name, email, message, language } = await request.json();

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Barcha maydonlarni to\'ldiring' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email noto\'g\'ri formatda' },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // xasandj2002@gmail.com
        pass: process.env.EMAIL_PASS, // App Password
      },
    });

    // Email template
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'xasandj2002@gmail.com',
      subject: `Portfolio: Yangi xabar - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #4F46E5; padding-bottom: 10px;">
            Yangi Xabar Portfolio Saytidan
          </h2>
          
          <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Ismi:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong>Til:</strong> ${language || 'uz'}</p>
          </div>
          
          <div style="background: #fff; padding: 20px; border-left: 4px solid #4F46E5; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Xabar:</h3>
            <p style="color: #555; line-height: 1.6;">${message}</p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #888; font-size: 12px;">
            <p>Bu xabar sizning portfolio saytingizdan yuborildi</p>
            <p>Sana: ${new Date().toLocaleString('uz-UZ')}</p>
          </div>
        </div>
      `,
      replyTo: email, // User'ning emailiga javob berish uchun
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Xabar muvaffaqiyatli yuborildi!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Email yuborishda xatolik:', error);
    return NextResponse.json(
      { error: 'Xabar yuborishda xatolik yuz berdi. Qaytadan urinib ko\'ring.' },
      { status: 500 }
    );
  }
}
