import HeroSection from "@/components/HeroSection";
import CourseRegistrationForm from '@/components/CourseRegistrationForm';
import Icon from "@/components/icon/Icon";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          <div className=" space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-10">
              Learn new skills when and where you like.
            </h1>
            <p className="text-xl sm:text-2xl leading-relaxed">
              Use the list below to bring attention to your product’s key
              differentiator.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                Hand-picked authors
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>
                Easy to follow curriculum
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                Money-back guarantee
              </li>
            </ul>
            <button className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                <span className="flex items-center justify-center gap-2">
                  <Icon icon="HeroAcademicCap" className="w-5 h-5" />
                  Join Now
                </span>
              </button>
          </div>
           <div className="space-y-6">
             {/* Animated Learning Illustration */}
             <div className="relative">
               <svg
                 viewBox="0 0 400 300"
                 className="w-full h-auto max-w-md mx-auto"
                 xmlns="http://www.w3.org/2000/svg"
               >
                 {/* Background elements */}
                 <defs>
                   <linearGradient id="bookGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                     <stop offset="0%" stopColor="#3B82F6" />
                     <stop offset="100%" stopColor="#1E40AF" />
                   </linearGradient>
                   <linearGradient id="screenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                     <stop offset="0%" stopColor="#F3F4F6" />
                     <stop offset="100%" stopColor="#E5E7EB" />
                   </linearGradient>
                 </defs>

                 {/* Floating knowledge particles */}
                 <circle cx="50" cy="50" r="3" fill="#60A5FA" className="animate-float">
                   <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
                 </circle>
                 <circle cx="350" cy="80" r="2" fill="#34D399" className="animate-float-delayed">
                   <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
                 </circle>
                 <circle cx="80" cy="250" r="2.5" fill="#F59E0B" className="animate-float">
                   <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite" />
                 </circle>

                 {/* Main book/laptop hybrid */}
                 <g className="animate-float">
                   {/* Book base */}
                   <rect x="120" y="140" width="160" height="120" rx="8" fill="url(#bookGradient)" />
                   <rect x="125" y="145" width="150" height="110" rx="4" fill="white" />
                   
                   {/* Screen/page content */}
                   <rect x="135" y="155" width="60" height="40" rx="4" fill="url(#screenGradient)" />
                   <rect x="205" y="155" width="60" height="40" rx="4" fill="#F8FAFC" />
                   
                   {/* Text lines on pages */}
                   <line x1="145" y1="165" x2="185" y2="165" stroke="#6B7280" strokeWidth="2" />
                   <line x1="145" y1="175" x2="180" y2="175" stroke="#9CA3AF" strokeWidth="1.5" />
                   <line x1="145" y1="185" x2="175" y2="185" stroke="#9CA3AF" strokeWidth="1.5" />
                   
                   <line x1="215" y1="165" x2="255" y2="165" stroke="#6B7280" strokeWidth="2" />
                   <line x1="215" y1="175" x2="250" y2="175" stroke="#9CA3AF" strokeWidth="1.5" />
                   <line x1="215" y1="185" x2="245" y2="185" stroke="#9CA3AF" strokeWidth="1.5" />

                   {/* Interactive elements */}
                   <circle cx="150" cy="220" r="8" fill="#10B981">
                     <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
                   </circle>
                   <circle cx="200" cy="220" r="8" fill="#F59E0B">
                     <animate attributeName="r" values="8;12;8" dur="2s" begin="0.5s" repeatCount="indefinite" />
                   </circle>
                   <circle cx="250" cy="220" r="8" fill="#EF4444">
                     <animate attributeName="r" values="8;12;8" dur="2s" begin="1s" repeatCount="indefinite" />
                   </circle>
                 </g>

                 {/* Floating academic icons */}
                 <g className="animate-float-delayed">
                   {/* Graduation cap */}
                   <path d="M80 100 L120 85 L160 100 L140 110 L120 105 L100 110 Z" fill="#1E40AF" />
                   <rect x="135" y="95" width="3" height="20" fill="#1E40AF" />
                   <circle cx="136.5" cy="92" r="3" fill="#F59E0B" />
                   <animate attributeName="transform" values="translate(0,0);translate(0,-5);translate(0,0)" dur="3s" repeatCount="indefinite" />
                 </g>

                 <g className="animate-float">
                   {/* Light bulb (ideas) */}
                   <circle cx="320" cy="180" r="15" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
                   <rect x="312" y="195" width="16" height="8" rx="2" fill="#F59E0B" />
                   <line x1="305" y1="165" x2="310" y2="170" stroke="#F59E0B" strokeWidth="2" />
                   <line x1="330" y1="170" x2="335" y2="165" stroke="#F59E0B" strokeWidth="2" />
                   <line x1="340" y1="180" x2="335" y2="180" stroke="#F59E0B" strokeWidth="2" />
                   <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
                 </g>

                 {/* Knowledge transfer arrows */}
                 <g className="animate-pulse">
                   <path d="M60 120 Q100 100 140 120" stroke="#60A5FA" strokeWidth="2" fill="none" strokeDasharray="5,5">
                     <animate attributeName="stroke-dashoffset" values="0;-10" dur="2s" repeatCount="indefinite" />
                   </path>
                   <polygon points="135,115 145,120 135,125" fill="#60A5FA" />
                 </g>

                 <g className="animate-pulse">
                   <path d="M280 120 Q320 100 360 120" stroke="#34D399" strokeWidth="2" fill="none" strokeDasharray="5,5">
                     <animate attributeName="stroke-dashoffset" values="0;-10" dur="2s" begin="1s" repeatCount="indefinite" />
                   </path>
                   <polygon points="355,115 365,120 355,125" fill="#34D399" />
                 </g>

                 {/* Digital elements */}
                 <g className="animate-float-delayed">
                   {/* WiFi symbol */}
                   <path d="M200 50 Q180 70 160 50" stroke="#6366F1" strokeWidth="2" fill="none" />
                   <path d="M200 50 Q190 60 180 50" stroke="#6366F1" strokeWidth="2" fill="none" />
                   <circle cx="200" cy="50" r="2" fill="#6366F1" />
                   <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
                 </g>

                 {/* Progress indicators */}
                 <g>
                   <rect x="50" y="280" width="300" height="4" rx="2" fill="#E5E7EB" />
                   <rect x="50" y="280" width="0" height="4" rx="2" fill="#10B981">
                     <animate attributeName="width" values="0;240;0" dur="4s" repeatCount="indefinite" />
                   </rect>
                 </g>
               </svg>

               {/* Floating text elements */}
               <div className="absolute top-4 left-4 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium animate-bounce">
                 Interactive Learning
               </div>
               <div className="absolute bottom-4 right-4 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                 Progress Tracking
               </div>
               <div className="absolute top-1/2 -right-4 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium animate-float">
                 Smart Education
               </div>
             </div>
           </div>
        </div>
      </div>
      
    </main>
  );
}
