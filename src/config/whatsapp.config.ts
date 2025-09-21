// WhatsApp Configuration
// Replace this with your actual WhatsApp Business number
// Format: Country code + phone number (without + sign)
// Example: For +1 (555) 123-4567, use: 15551234567

export const WHATSAPP_CONFIG = {
  // Main WhatsApp Business number for course registrations
  BUSINESS_NUMBER: import.meta.env.VITE_WHATSAPP_BUSINESS_NUMBER || '+962799153537',
  
  // Alternative numbers for different departments (optional)
  DEPARTMENTS: {
    ADMISSIONS: import.meta.env.VITE_WHATSAPP_ADMISSIONS || '+962799153537',
    SUPPORT: import.meta.env.VITE_WHATSAPP_SUPPORT || '+962799153537',
    TECHNICAL: import.meta.env.VITE_WHATSAPP_TECHNICAL || '+962799153537',
  },
  
  // Message templates
  TEMPLATES: {
    REGISTRATION_SUCCESS: '✅ Registration received! We will contact you within 24 hours.',
    WELCOME_MESSAGE: '🎓 Welcome to our institute! Your learning journey begins here.',
    AUTO_SEND_SUCCESS: '🚀 WhatsApp opened automatically! Just press "Send" to complete your registration.',
    AUTO_SEND_INSTRUCTIONS: 'Your registration details are ready to send. Simply press the Send button in WhatsApp.',
  },
  
  // Settings
  SETTINGS: {
    OPEN_IN_NEW_TAB: true,
    FALLBACK_TO_CLIPBOARD: true,
    AUTO_DETECT_DEVICE: true,
    ENABLE_AUTO_SEND: true, // Automatically open WhatsApp after form submission
    AUTO_SEND_DELAY: 500, // Delay in ms before opening WhatsApp
  }
};

// Utility function to get clean phone number
export function getCleanPhoneNumber(phoneNumber: string): string {
  return phoneNumber.replace(/\D/g, '');
}

// Utility function to format phone number for display
export function formatPhoneNumber(phoneNumber: string): string {
  const cleaned = getCleanPhoneNumber(phoneNumber);
  if (cleaned.length === 11 && cleaned.startsWith('1')) {
    // US number format
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  return `+${cleaned}`;
}
