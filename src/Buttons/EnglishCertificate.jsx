import React from 'react';
import owl from '../assets/owl.avif';
import dog from '../assets/dog.avif';
import uOfTLogo from '../assets/University of Toronto Logo.avif';

const EnglishCertificate = () => {
  return (
    <div className="font-sans bg-white">
      <div className="bg-[#FFF3C2]">
        <div className="container mx-auto p-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 text-left mb-12 md:mb-0 mr-12">
              <h1 className="text-5xl font-bold text-[#0D2451] mb-8 ">
                Certify Your English
                <br />
                <span className="relative">
                  Skills
                  <svg className="absolute -bottom-2 left-0 w-full h-4" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 Q25,0 50,5 T100,5" stroke="#FFD700" strokeWidth="3" fill="none" />
                  </svg>
                </span>
              </h1>
              <ul className="space-y-4 text-lg text-gray-700 mb-8">
                <li className="flex items-center">
                  <span className="bg-yellow-400 text-white rounded-full p-1 mr-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </span>
                  Take the test anytime, no scheduling required.
                </li>
                <li className="flex items-center">
                  <span className="bg-yellow-400 text-white rounded-full p-1 mr-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </span>
                  Receive your results within 2 days.
                </li>
                <li className="flex items-center">
                  <span className="bg-yellow-400 text-white rounded-full p-1 mr-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </span>
                  Get certified for a fraction of the cost of other exams.
                </li>
              </ul>
              <button className="bg-yellow-400 text-[#0D2451] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors text-lg">
                Get Started for FREE!
              </button>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <img src={owl} alt="Cute Owl Character" className="w-3/4 md:w-full max-w-sm" />
            </div>
          </div>
          <div className="mt-16 flex justify-center">
            <img src={uOfTLogo} alt="University of Toronto Logo" className="h-full w-full" />
          </div>
        </div>
      </div>

      <div className="container mx-auto p-8">
        <div className="mt-24 bg-[#FEF3C7] rounded-2xl p-12 text-center relative">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2">
            <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-gray-500">Image</span>
            </div>
          </div>
          <h2 className="text-4xl font-bold text-[#0D2451] mt-8 mb-4">Fast Results, Anywhere in the World</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
            Take your test from anywhere and get your results quickly. Inkstall's efficient process ensures you receive accurate scores in just 2 days, no matter where you are.
          </p>
          <button className="bg-yellow-400 text-[#0D2451] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors text-lg">
            Take the Test Now!
          </button>
        </div>

        <div className="mt-24 flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="md:w-1/2 text-left md:mr-12">
            <h2 className="text-4xl font-bold text-[#0D2451] mb-8">
              Accurate Results in
              <br />
              Minutes
            </h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-yellow-400 rounded-full p-2 mr-4 mt-1 flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-xl font-bold text-blue-800">Quick Setup</h3>
                    <span className="text-sm text-gray-500">5 minutes</span>
                  </div>
                  <p className="text-gray-700">A brief introduction to guide you through test instructions and requirements.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-yellow-400 rounded-full p-2 mr-4 mt-1 flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-xl font-bold text-blue-800">Adaptive Test</h3>
                    <span className="text-sm text-gray-500">45 minutes</span>
                  </div>
                  <p className="text-gray-700">A range of tailored questions to evaluate your English proficiency.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-yellow-400 rounded-full p-2 mr-4 mt-1 flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-xl font-bold text-blue-800">Speaking & Writing</h3>
                    <span className="text-sm text-gray-500">10 minutes</span>
                  </div>
                  <p className="text-gray-700">Open-ended questions submitted to institutions alongside your score for a complete assessment.</p>
                </div>
              </div>
            </div>
            <button className="mt-8 bg-yellow-400 text-[#0D2451] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors text-lg">
              Watch the Walkthrough Video
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src={dog} alt="Fox character with glasses" className="w-full max-w-md" />
          </div>
        </div>

        <div className="py-24">
          <div className="bg-[#0D2451] text-white rounded-3xl p-16 text-center relative z-10 max-w-5xl mx-auto">
            <img src={dog} alt="Fox character" className="absolute -bottom-12 -left-20 w-48 z-20" />
            <img src={owl} alt="Owl character" className="absolute -top-16 -right-16 w-48 z-20" />
            <h2 className="text-5xl font-bold mb-6">Get Started</h2>
            <p className="text-xl max-w-2xl mx-auto mb-8">
              Sign up now to certify your English proficiency with Inkstall. Test online anytime, anywhere, and complete the assessment in just 1 hour. Receive results within 2 days and share them with over 5,500 institutions worldwide.
            </p>
            <div className="flex justify-center gap-4">
              <button className="bg-yellow-400 text-[#0D2451] font-bold py-3 px-12 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors text-lg">
                Practice
              </button>
              <button className="bg-yellow-400 text-[#0D2451] font-bold py-3 px-12 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors text-lg">
                Start the Test
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnglishCertificate;
