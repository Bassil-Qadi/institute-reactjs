# WhatsApp Integration Setup

## 🚀 Quick Setup

### 1. Configure Your WhatsApp Business Number

Edit the file `src/config/whatsapp.config.ts` and replace the default number:

```typescript
export const WHATSAPP_CONFIG = {
  // Replace with your actual WhatsApp Business number
  BUSINESS_NUMBER: '+1234567890', // ← Change this to your number
  
  // Optional: Set different numbers for different departments
  DEPARTMENTS: {
    ADMISSIONS: '+1234567890',
    SUPPORT: '+1234567890',
    TECHNICAL: '+1234567890',
  },
  // ...
};
```

### 2. Phone Number Format

Make sure to use the international format:
- ✅ Correct: `+15551234567` (country code + number)
- ❌ Wrong: `(555) 123-4567`
- ❌ Wrong: `555-123-4567`

### 3. Environment Variables (Optional)

You can also use environment variables by creating a `.env` file:

```env
VITE_WHATSAPP_BUSINESS_NUMBER=+15551234567
VITE_WHATSAPP_ADMISSIONS=+15551234567
VITE_WHATSAPP_SUPPORT=+15551234567
```

## 🔧 How It Works

### 1. Automatic Detection
- **Mobile devices**: Opens WhatsApp app directly
- **Desktop**: Opens WhatsApp Web
- **Fallback**: Copies message to clipboard if automatic methods fail

### 2. Message Format
The system automatically formats registration data into a professional WhatsApp message:

```
🎓 NEW COURSE REGISTRATION

👤 PERSONAL INFORMATION
• Name: John Doe
• Email: john@example.com
• Phone: +1 (555) 123-4567
...

📚 COURSE DETAILS
• Course: Full Stack Web Development
• Duration: 16 weeks
• Price: $499
...
```

### 3. Error Handling
- If WhatsApp fails to open, the message is copied to clipboard
- Users get clear instructions on how to manually send the message
- Multiple fallback options ensure the registration data always reaches you

## 📱 Testing

1. Go to `/register` in your app
2. Fill out the course registration form
3. Submit the form
4. Check that:
   - WhatsApp opens with the pre-filled message
   - OR the message is copied to clipboard
   - The success screen shows the correct status

## 🎯 Customization

### Message Template
Edit `src/services/whatsappService.ts` to customize the message format:

```typescript
export function formatWhatsAppMessage(data: CourseRegistrationData): string {
  const message = `
🎓 *YOUR CUSTOM HEADER*
// ... customize the message format
  `.trim();
  return message;
}
```

### Success Messages
Edit `src/config/whatsapp.config.ts` to customize success messages:

```typescript
TEMPLATES: {
  REGISTRATION_SUCCESS: '✅ Your custom success message!',
  WELCOME_MESSAGE: '🎓 Your custom welcome message!',
}
```

## 🔒 Security Notes

- Never commit real phone numbers to version control
- Use environment variables for production
- Consider rate limiting for form submissions
- Monitor for spam or abuse

## 📞 Support

If you need help setting this up:
1. Check the browser console for error messages
2. Verify your phone number format
3. Test on different devices (mobile vs desktop)
4. Ensure WhatsApp is installed on the test device
