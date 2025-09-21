import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Icon from '@/components/icon/Icon';
import { autoSendToWhatsApp, copyToClipboardAndShowInstructions, formatWhatsAppMessage } from '@/services/whatsappService';
import { WHATSAPP_CONFIG, formatPhoneNumber } from '@/config/whatsapp.config';

// Available courses data
const availableCourses = [
  { id: 'cs101', name: 'Introduction to Computer Science', duration: '12 weeks', price: '$299' },
  { id: 'web201', name: 'Full Stack Web Development', duration: '16 weeks', price: '$499' },
  { id: 'data301', name: 'Data Science & Analytics', duration: '20 weeks', price: '$699' },
  { id: 'ai401', name: 'Artificial Intelligence Fundamentals', duration: '14 weeks', price: '$599' },
  { id: 'mobile201', name: 'Mobile App Development', duration: '12 weeks', price: '$449' },
  { id: 'cyber301', name: 'Cybersecurity Essentials', duration: '10 weeks', price: '$399' },
  { id: 'design101', name: 'UI/UX Design Principles', duration: '8 weeks', price: '$349' },
  { id: 'business201', name: 'Digital Marketing Strategy', duration: '6 weeks', price: '$249' },
];

// Validation schema using Yup
const validationSchema = Yup.object({
  firstName: Yup.string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters')
    .matches(/^[A-Za-z\s]+$/, 'First name can only contain letters')
    .required('First name is required'),
  
  lastName: Yup.string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters')
    .matches(/^[A-Za-z\s]+$/, 'Last name can only contain letters')
    .required('Last name is required'),
  
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  
  phone: Yup.string()
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number')
    .required('Phone number is required'),
  
  dateOfBirth: Yup.date()
    .max(new Date(), 'Date of birth cannot be in the future')
    .min(new Date('1920-01-01'), 'Please enter a valid date of birth')
    .required('Date of birth is required'),
  
  address: Yup.string()
    .min(10, 'Address must be at least 10 characters')
    .max(200, 'Address must be less than 200 characters')
    .required('Address is required'),
  
  city: Yup.string()
    .min(2, 'City must be at least 2 characters')
    .max(50, 'City must be less than 50 characters')
    .required('City is required'),
  
  country: Yup.string()
    .required('Country is required'),
  
  education: Yup.string()
    .required('Education level is required'),
  
  courseId: Yup.string()
    .required('Please select a course'),
  
  experience: Yup.string()
    .required('Please select your experience level'),
  
  motivation: Yup.string()
    .min(50, 'Please provide at least 50 characters explaining your motivation')
    .max(500, 'Motivation must be less than 500 characters')
    .required('Please tell us why you want to take this course'),
  
  terms: Yup.boolean()
    .oneOf([true], 'You must accept the terms and conditions'),
  
  newsletter: Yup.boolean(),
});

// Initial form values
const initialValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  address: '',
  city: '',
  country: '',
  education: '',
  courseId: '',
  experience: '',
  motivation: '',
  terms: false,
  newsletter: false,
};

interface CourseRegistrationFormProps {
  onSubmit?: (values: typeof initialValues) => void;
  onClose?: () => void;
}

export default function CourseRegistrationForm({ onSubmit, onClose }: CourseRegistrationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [whatsappStatus, setWhatsappStatus] = useState<'idle' | 'preparing' | 'sending' | 'sent' | 'clipboard' | 'error'>('idle');
  const [clipboardMessage, setClipboardMessage] = useState('');
  const [autoSendResult, setAutoSendResult] = useState<{ method: string; success: boolean } | null>(null);

  const handleSubmit = async (values: typeof initialValues) => {
    setIsSubmitting(true);
    setWhatsappStatus('idle');
    setAutoSendResult(null);
    
    try {
      // Simulate form validation and processing
      await new Promise(resolve => setTimeout(resolve, 800));
      
      console.log('Form submitted:', values);
      
      // Call the original onSubmit if provided
      if (onSubmit) {
        onSubmit(values);
      }
      
      // Prepare for automatic WhatsApp sending
      setWhatsappStatus('preparing');
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Automatically send to WhatsApp
      setWhatsappStatus('sending');
      
      const result = await autoSendToWhatsApp(values);
      setAutoSendResult(result);
      
      if (result.success) {
        if (result.method === 'whatsapp_opened') {
          setWhatsappStatus('sent');
        } else if (result.method === 'clipboard_fallback') {
          setWhatsappStatus('clipboard');
          if (result.message) {
            setClipboardMessage(result.message);
          }
        }
        setSubmitSuccess(true);
        
        // Reset form after successful submission
        setTimeout(() => {
          setSubmitSuccess(false);
          setWhatsappStatus('idle');
          setAutoSendResult(null);
          if (onClose) {
            onClose();
          }
        }, 7000); // Give more time to see the success message
        
      } else {
        setWhatsappStatus('error');
        setSubmitSuccess(true); // Still show success for form submission
      }
      
    } catch (error) {
      console.error('Form submission error:', error);
      setWhatsappStatus('error');
      setSubmitSuccess(true); // Still show success for form submission
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="max-w-3xl mx-auto p-8 bg-white rounded-2xl shadow-xl">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon icon="HeroCheckCircle" className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for registering! Your course registration has been submitted successfully.
          </p>

          {/* WhatsApp Status */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center justify-center gap-2">
              <Icon icon="HeroChatBubbleLeftRight" className="w-5 h-5 text-green-600" />
              Automatic WhatsApp Notification
            </h3>
            
            {whatsappStatus === 'preparing' && (
              <div className="flex items-center justify-center gap-2 text-blue-600">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span>Preparing WhatsApp message...</span>
              </div>
            )}
            
            {whatsappStatus === 'sending' && (
              <div className="flex items-center justify-center gap-2 text-blue-600">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span>Opening WhatsApp automatically...</span>
              </div>
            )}
            
            {whatsappStatus === 'sent' && (
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
                  <Icon icon="HeroCheckCircle" className="w-5 h-5" />
                  <span className="font-semibold">WhatsApp Opened Successfully!</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  WhatsApp has been opened automatically with your registration details pre-filled.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-green-800 font-medium mb-1">📱 Next Step:</p>
                  <p className="text-sm text-green-700">
                    Simply press the <strong>"Send"</strong> button in WhatsApp to complete the process.
                  </p>
                </div>
                <p className="text-sm text-gray-600">
                  Sending to: {formatPhoneNumber(WHATSAPP_CONFIG.BUSINESS_NUMBER)}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  We will contact you within 24 hours with course details and next steps.
                </p>
              </div>
            )}
            
            {whatsappStatus === 'clipboard' && (
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-orange-600 mb-2">
                  <Icon icon="HeroClipboard" className="w-5 h-5" />
                  <span className="font-semibold">Copied to Clipboard</span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Your registration details have been copied to clipboard. Please send them to our WhatsApp manually:
                </p>
                <div className="bg-white border border-gray-200 rounded p-3 mb-4">
                  <p className="font-mono text-sm text-blue-600">{formatPhoneNumber(WHATSAPP_CONFIG.BUSINESS_NUMBER)}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <button
                    onClick={() => window.open(`https://wa.me/${WHATSAPP_CONFIG.BUSINESS_NUMBER.replace(/\D/g, '')}`, '_blank')}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm transition-colors duration-200"
                  >
                    Open WhatsApp
                  </button>
                  <button
                    onClick={() => navigator.clipboard.writeText(clipboardMessage)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition-colors duration-200"
                  >
                    Copy Again
                  </button>
                </div>
              </div>
            )}
            
            {whatsappStatus === 'error' && (
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-red-600 mb-2">
                  <Icon icon="HeroExclamationTriangle" className="w-5 h-5" />
                  <span className="font-semibold">WhatsApp Send Failed</span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Unable to send automatically. Please contact us directly at:
                </p>
                <div className="bg-white border border-gray-200 rounded p-3 mb-4">
                  <p className="font-mono text-sm text-blue-600">{formatPhoneNumber(WHATSAPP_CONFIG.BUSINESS_NUMBER)}</p>
                </div>
                <button
                  onClick={() => window.open(`https://wa.me/${WHATSAPP_CONFIG.BUSINESS_NUMBER.replace(/\D/g, '')}`, '_blank')}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm transition-colors duration-200"
                >
                  Contact via WhatsApp
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Close
            </button>
            {whatsappStatus === 'sent' && (
              <button
                onClick={() => window.open(`https://wa.me/${WHATSAPP_CONFIG.BUSINESS_NUMBER.replace(/\D/g, '')}`, '_blank')}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <Icon icon="HeroChatBubbleLeftRight" className="w-4 h-4" />
                Open WhatsApp
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-2xl shadow-xl">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Icon icon="HeroAcademicCap" className="w-8 h-8 text-blue-600" />
            Course Registration
          </h2>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <Icon icon="HeroXMark" className="w-6 h-6" />
            </button>
          )}
        </div>
        <p className="text-gray-600">
          Fill in your details below to register for your chosen course. All fields marked with * are required.
        </p>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, isValid }) => (
          <Form className="space-y-8">
            {/* Personal Information Section */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Icon icon="HeroUser" className="w-5 h-5 text-blue-600" />
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <Field
                    type="text"
                    id="firstName"
                    name="firstName"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                      errors.firstName && touched.firstName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your first name"
                  />
                  <ErrorMessage name="firstName" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <Field
                    type="text"
                    id="lastName"
                    name="lastName"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                      errors.lastName && touched.lastName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your last name"
                  />
                  <ErrorMessage name="lastName" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <Field
                    type="email"
                    id="email"
                    name="email"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                      errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your email address"
                  />
                  <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <Field
                    type="tel"
                    id="phone"
                    name="phone"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                      errors.phone && touched.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+1 (555) 123-4567"
                  />
                  <ErrorMessage name="phone" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth *
                  </label>
                  <Field
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                      errors.dateOfBirth && touched.dateOfBirth ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  <ErrorMessage name="dateOfBirth" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <label htmlFor="education" className="block text-sm font-medium text-gray-700 mb-2">
                    Education Level *
                  </label>
                  <Field
                    as="select"
                    id="education"
                    name="education"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                      errors.education && touched.education ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select your education level</option>
                    <option value="high-school">High School</option>
                    <option value="associate">Associate Degree</option>
                    <option value="bachelor">Bachelor's Degree</option>
                    <option value="master">Master's Degree</option>
                    <option value="doctorate">Doctorate</option>
                    <option value="other">Other</option>
                  </Field>
                  <ErrorMessage name="education" component="div" className="text-red-500 text-sm mt-1" />
                </div>
              </div>
            </div>

            {/* Address Information Section */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Icon icon="HeroMapPin" className="w-5 h-5 text-blue-600" />
                Address Information
              </h3>
              
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Street Address *
                  </label>
                  <Field
                    type="text"
                    id="address"
                    name="address"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                      errors.address && touched.address ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your full address"
                  />
                  <ErrorMessage name="address" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <Field
                      type="text"
                      id="city"
                      name="city"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                        errors.city && touched.city ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your city"
                    />
                    <ErrorMessage name="city" component="div" className="text-red-500 text-sm mt-1" />
                  </div>

                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                      Country *
                    </label>
                    <Field
                      as="select"
                      id="country"
                      name="country"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                        errors.country && touched.country ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select your country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="JP">Japan</option>
                      <option value="IN">India</option>
                      <option value="BR">Brazil</option>
                      <option value="other">Other</option>
                    </Field>
                    <ErrorMessage name="country" component="div" className="text-red-500 text-sm mt-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Course Selection Section */}
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Icon icon="HeroBookOpen" className="w-5 h-5 text-blue-600" />
                Course Selection
              </h3>
              
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label htmlFor="courseId" className="block text-sm font-medium text-gray-700 mb-2">
                    Select Course *
                  </label>
                  <Field
                    as="select"
                    id="courseId"
                    name="courseId"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                      errors.courseId && touched.courseId ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Choose a course</option>
                    {availableCourses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.name} - {course.duration} - {course.price}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="courseId" component="div" className="text-red-500 text-sm mt-1" />
                  
                  {values.courseId && (
                    <div className="mt-4 p-4 bg-white rounded-lg border border-blue-200">
                      {(() => {
                        const selectedCourse = availableCourses.find(course => course.id === values.courseId);
                        return selectedCourse ? (
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">{selectedCourse.name}</h4>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Icon icon="HeroClock" className="w-4 h-4" />
                                {selectedCourse.duration}
                              </span>
                              <span className="flex items-center gap-1">
                                <Icon icon="HeroCurrencyDollar" className="w-4 h-4" />
                                {selectedCourse.price}
                              </span>
                            </div>
                          </div>
                        ) : null;
                      })()}
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                    Experience Level *
                  </label>
                  <Field
                    as="select"
                    id="experience"
                    name="experience"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                      errors.experience && touched.experience ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select your experience level</option>
                    <option value="beginner">Beginner - No prior experience</option>
                    <option value="intermediate">Intermediate - Some experience</option>
                    <option value="advanced">Advanced - Extensive experience</option>
                  </Field>
                  <ErrorMessage name="experience" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <label htmlFor="motivation" className="block text-sm font-medium text-gray-700 mb-2">
                    Why do you want to take this course? *
                  </label>
                  <Field
                    as="textarea"
                    id="motivation"
                    name="motivation"
                    rows={4}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 resize-vertical ${
                      errors.motivation && touched.motivation ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Please tell us about your goals and motivation for taking this course..."
                  />
                  <ErrorMessage name="motivation" component="div" className="text-red-500 text-sm mt-1" />
                  <div className="text-sm text-gray-500 mt-1">
                    {values.motivation.length}/500 characters
                  </div>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Icon icon="HeroShieldCheck" className="w-5 h-5 text-blue-600" />
                Terms and Conditions
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Field
                    type="checkbox"
                    id="terms"
                    name="terms"
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-700">
                    I agree to the{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                      Terms and Conditions
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                      Privacy Policy
                    </a>
                    . *
                  </label>
                </div>
                <ErrorMessage name="terms" component="div" className="text-red-500 text-sm" />

                <div className="flex items-start gap-3">
                  <Field
                    type="checkbox"
                    id="newsletter"
                    name="newsletter"
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="newsletter" className="text-sm text-gray-700">
                    I would like to receive updates about new courses and educational content via email.
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                disabled={!isValid || isSubmitting}
                className={`flex-1 flex items-center justify-center gap-2 py-4 px-8 rounded-lg font-semibold text-white transition-all duration-200 ${
                  !isValid || isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 shadow-lg hover:shadow-xl'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Icon icon="HeroAcademicCap" className="w-5 h-5" />
                    Register for Course
                  </>
                )}
              </button>
              
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 sm:flex-none px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
