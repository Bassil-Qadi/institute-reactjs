import React from 'react';
import Icon from '@/components/icon/Icon';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-indigo-400/30 rounded-lg rotate-45 animate-bounce"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-sky-400/25 rounded-full animate-ping"></div>
        <div className="absolute bottom-20 right-40 w-24 h-24 bg-violet-400/20 rounded-full animate-pulse"></div>
        
        {/* Floating academic icons */}
        <div className="absolute top-60 left-1/4 animate-float">
          <Icon icon="HeroBookOpen" className="w-8 h-8 text-blue-300/40" />
        </div>
        <div className="absolute top-32 right-1/3 animate-float-delayed">
          <Icon icon="HeroAcademicCap" className="w-10 h-10 text-indigo-300/40" />
        </div>
        <div className="absolute bottom-60 right-1/4 animate-float">
          <Icon icon="HeroLightBulb" className="w-6 h-6 text-yellow-300/40" />
        </div>
        
        {/* Grid pattern overlay */}
        <div
  className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&#39;60&#39; height=&#39;60&#39; viewBox=&#39;0 0 60 60&#39; xmlns=&#39;http://www.w3.org/2000/svg&#39;%3E%3Cg fill=&#39;none&#39; fill-rule=&#39;evenodd&#39;%3E%3Cg fill=&#39;%23ffffff&#39; fill-opacity=&#39;0.05&#39;%3E%3Ccircle cx=&#39;30&#39; cy=&#39;30&#39; r=&#39;1&#39;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"
/>

      </div>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          
          {/* Left Column - Text Content */}
          <div className="text-white space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Excellence in
                <span className="block bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Education
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-blue-100 leading-relaxed">
                Empowering minds, shaping futures, and building tomorrow's leaders through innovative learning experiences.
              </p>
              <p className="text-lg text-blue-200 max-w-2xl">
                Join our community of learners and educators dedicated to academic excellence, 
                personal growth, and making a positive impact in the world.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                <span className="flex items-center justify-center gap-2">
                  <Icon icon="HeroAcademicCap" className="w-5 h-5" />
                  Explore Programs
                </span>
              </button>
              <button className="border-2 border-blue-300 text-blue-100 hover:bg-blue-300 hover:text-blue-900 font-semibold py-4 px-8 rounded-lg transform hover:scale-105 transition-all duration-300">
                <span className="flex items-center justify-center gap-2">
                  <Icon icon="HeroPlay" className="w-5 h-5" />
                  Watch Video
                </span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-blue-700/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-300">5000+</div>
                <div className="text-sm text-blue-200">Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-300">200+</div>
                <div className="text-sm text-blue-200">Faculty</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-300">50+</div>
                <div className="text-sm text-blue-200">Programs</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Content */}
          <div className="relative">
            {/* Main illustration container */}
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              
              {/* Academic Icons Grid */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-500/20 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-blue-500/30 transition-all duration-300 transform hover:scale-105">
                  <Icon icon="HeroBookOpen" className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                  <h3 className="text-white font-semibold text-sm">Learning</h3>
                </div>
                <div className="bg-indigo-500/20 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-indigo-500/30 transition-all duration-300 transform hover:scale-105">
                  <Icon icon="HeroUsers" className="w-12 h-12 text-indigo-300 mx-auto mb-3" />
                  <h3 className="text-white font-semibold text-sm">Community</h3>
                </div>
                <div className="bg-violet-500/20 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-violet-500/30 transition-all duration-300 transform hover:scale-105">
                  <Icon icon="HeroTrophy" className="w-12 h-12 text-violet-300 mx-auto mb-3" />
                  <h3 className="text-white font-semibold text-sm">Excellence</h3>
                </div>
              </div>

              {/* Central feature */}
              <div className="bg-gradient-to-r from-blue-500/30 to-indigo-500/30 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
                <Icon icon="HeroAcademicCap" className="w-20 h-20 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Join Our Institution</h3>
                <p className="text-blue-100">Where knowledge meets opportunity</p>
              </div>

              {/* Floating elements around the container */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-green-400 rounded-full animate-ping"></div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute -z-10 top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -z-10 bottom-10 -left-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Icon icon="HeroChevronDown" className="w-6 h-6 text-white/60" />
      </div>
    </section>
  );
}
