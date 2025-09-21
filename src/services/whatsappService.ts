import { WHATSAPP_CONFIG, getCleanPhoneNumber } from '@/config/whatsapp.config';

// WhatsApp Business number from configuration
const WHATSAPP_BUSINESS_NUMBER = WHATSAPP_CONFIG.BUSINESS_NUMBER;

interface CourseRegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  city: string;
  country: string;
  education: string;
  courseId: string;
  experience: string;
  motivation: string;
  terms: boolean;
  newsletter: boolean;
}

// Available courses mapping
const courseNames: Record<string, string> = {
  'cs101': 'Introduction to Computer Science',
  'web201': 'Full Stack Web Development',
  'data301': 'Data Science & Analytics',
  'ai401': 'Artificial Intelligence Fundamentals',
  'mobile201': 'Mobile App Development',
  'cyber301': 'Cybersecurity Essentials',
  'design101': 'UI/UX Design Principles',
  'business201': 'Digital Marketing Strategy',
};

const coursePricing: Record<string, { duration: string; price: string }> = {
  'cs101': { duration: '12 weeks', price: '$299' },
  'web201': { duration: '16 weeks', price: '$499' },
  'data301': { duration: '20 weeks', price: '$699' },
  'ai401': { duration: '14 weeks', price: '$599' },
  'mobile201': { duration: '12 weeks', price: '$449' },
  'cyber301': { duration: '10 weeks', price: '$399' },
  'design101': { duration: '8 weeks', price: '$349' },
  'business201': { duration: '6 weeks', price: '$249' },
};

/**
 * Formats the registration data into a WhatsApp message
 */
export function formatWhatsAppMessage(data: CourseRegistrationData): string {
  const selectedCourse = courseNames[data.courseId] || 'Unknown Course';
  const courseDetails = coursePricing[data.courseId];
  
  const message = `
🎓 *NEW COURSE REGISTRATION*

👤 *PERSONAL INFORMATION*
• Name: ${data.firstName} ${data.lastName}
• Email: ${data.email}
• Phone: ${data.phone}
• Date of Birth: ${new Date(data.dateOfBirth).toLocaleDateString()}
• Education: ${data.education}

📍 *ADDRESS*
• Address: ${data.address}
• City: ${data.city}
• Country: ${data.country}

📚 *COURSE DETAILS*
• Course: ${selectedCourse}
• Duration: ${courseDetails?.duration || 'N/A'}
• Price: ${courseDetails?.price || 'N/A'}
• Experience Level: ${data.experience}

💭 *MOTIVATION*
${data.motivation}

✅ *PREFERENCES*
• Newsletter: ${data.newsletter ? 'Yes' : 'No'}
• Terms Accepted: ${data.terms ? 'Yes' : 'No'}

📅 *Registration Date*
${new Date().toLocaleString()}

---
Please process this registration and send confirmation details to the student.
  `.trim();

  return message;
}

/**
 * Opens WhatsApp with a pre-formatted message and enhanced UX
 */
export function sendToWhatsApp(data: CourseRegistrationData): Promise<boolean> {
  return new Promise((resolve, reject) => {
    try {
      const message = formatWhatsAppMessage(data);
      const encodedMessage = encodeURIComponent(message);
      
      // Remove any non-digit characters from phone number
      const cleanPhoneNumber = getCleanPhoneNumber(WHATSAPP_BUSINESS_NUMBER);
      
      // Create WhatsApp URL
      const whatsappUrl = `https://wa.me/${cleanPhoneNumber}?text=${encodedMessage}`;
      
      // Enhanced opening strategy
      if (isMobileDevice()) {
        // On mobile, try to open the app directly
        window.location.href = whatsappUrl;
        
        // Give it a moment, then resolve
        setTimeout(() => {
          resolve(true);
        }, 500);
      } else {
        // On desktop, open in new tab with focus
        const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        
        if (whatsappWindow) {
          // Try to focus the new window
          try {
            whatsappWindow.focus();
          } catch (e) {
            // Focus might fail due to browser policies, that's okay
          }
          
          // Wait a moment to ensure the window opens, then resolve
          setTimeout(() => {
            resolve(true);
          }, 800);
        } else {
          // If popup was blocked, try direct navigation
          window.location.href = whatsappUrl;
          resolve(true);
        }
      }
    } catch (error) {
      console.error('Error sending to WhatsApp:', error);
      reject(error);
    }
  });
}

/**
 * Alternative method: Copy message to clipboard and show WhatsApp instructions
 */
export async function copyToClipboardAndShowInstructions(data: CourseRegistrationData): Promise<string> {
  const message = formatWhatsAppMessage(data);
  
  try {
    await navigator.clipboard.writeText(message);
    return message;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    throw new Error('Failed to copy message to clipboard');
  }
}

/**
 * Send via WhatsApp Web (desktop-friendly)
 */
export function sendViaWhatsAppWeb(data: CourseRegistrationData): void {
  const message = formatWhatsAppMessage(data);
  const encodedMessage = encodeURIComponent(message);
  const cleanPhoneNumber = getCleanPhoneNumber(WHATSAPP_BUSINESS_NUMBER);
  
  const whatsappWebUrl = `https://web.whatsapp.com/send?phone=${cleanPhoneNumber}&text=${encodedMessage}`;
  window.open(whatsappWebUrl, '_blank');
}

/**
 * Detect if user is on mobile device
 */
export function isMobileDevice(): boolean {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

/**
 * Smart WhatsApp sending - chooses best method based on device
 */
export function smartSendToWhatsApp(data: CourseRegistrationData): Promise<boolean> {
  if (isMobileDevice()) {
    return sendToWhatsApp(data);
  } else {
    // On desktop, use WhatsApp Web
    sendViaWhatsAppWeb(data);
    return Promise.resolve(true);
  }
}

/**
 * Automatic WhatsApp message sending with enhanced UX
 * This provides the closest experience to "automatic" sending possible
 */
export function autoSendToWhatsApp(data: CourseRegistrationData): Promise<{
  success: boolean;
  method: 'whatsapp_opened' | 'clipboard_fallback';
  message?: string;
}> {
  return new Promise(async (resolve) => {
    try {
      // First, try to open WhatsApp immediately
      const whatsappSuccess = await smartSendToWhatsApp(data);
      
      if (whatsappSuccess) {
        resolve({
          success: true,
          method: 'whatsapp_opened'
        });
      } else {
        throw new Error('WhatsApp opening failed');
      }
    } catch (error) {
      console.log('WhatsApp direct opening failed, using clipboard fallback...');
      
      // Fallback to clipboard
      try {
        const message = await copyToClipboardAndShowInstructions(data);
        resolve({
          success: true,
          method: 'clipboard_fallback',
          message
        });
      } catch (clipboardError) {
        console.error('Both WhatsApp and clipboard methods failed:', clipboardError);
        resolve({
          success: false,
          method: 'clipboard_fallback'
        });
      }
    }
  });
}

/**
 * Configuration setter for WhatsApp business number
 */
export function setWhatsAppBusinessNumber(phoneNumber: string): void {
  // This would ideally be stored in environment variables or config
  console.log(`WhatsApp Business Number set to: ${phoneNumber}`);
}

export { WHATSAPP_BUSINESS_NUMBER };
