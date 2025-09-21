import React, { useState } from 'react';
import CourseRegistrationForm from '@/components/CourseRegistrationForm';
import Icon from '@/components/icon/Icon';

export default function CourseRegistrationDemo() {
  const [showForm, setShowForm] = useState(false);

  const handleFormSubmit = (values: any) => {
    console.log('Course registration submitted:', values);
    // Here you would typically send the data to your backend
    alert('Registration submitted successfully! Check the console for details.');
  };

  const handleFormClose = () => {
    setShowForm(false);
  };

  if (showForm) {
    return (
      <div className="min-h-screen bg-gray-100 py-12 px-4">
        <CourseRegistrationForm onSubmit={handleFormSubmit} onClose={handleFormClose} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon icon="HeroAcademicCap" className="w-8 h-8 text-blue-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Course Registration
          </h1>
          
          <p className="text-gray-600 mb-8">
            Ready to start your learning journey? Click below to register for one of our comprehensive courses.
          </p>
          
          <button
            onClick={() => setShowForm(true)}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <span className="flex items-center justify-center gap-2">
              <Icon icon="HeroPlus" className="w-5 h-5" />
              Register Now
            </span>
          </button>
          
          <div className="mt-6 text-sm text-gray-500">
            <p>✓ Easy registration process</p>
            <p>✓ Multiple course options</p>
            <p>✓ Secure and validated</p>
          </div>
        </div>
      </div>
    </div>
  );
}
