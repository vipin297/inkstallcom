import React from 'react';
import { useNavigate } from 'react-router-dom';
import BookDemo from './Buttons/BookDemo';
// Tailwind CSS replaces custom CSS
import flipped from './assets/Flipped.avif'
import phone from "./assets/phone .avif"
import crocodile from './assets/crocodile.avif'
import ant from './assets/ant.avif'
import star from './assets/star.avif'
import alien from './assets/alien.avif'
import girl from './assets/girl.avif'
import boy from './assets/boy.avif'
import panda from './assets/panda.png'
import owl from './assets/owl.avif'
import doll from './assets/doll.avif'
import tiger from './assets/tiger.avif'
import { HiDownload } from 'react-icons/hi'


const subjects = [
  { icon: '🧪', name: 'Chemistry' },
  { icon: '🧬', name: 'Biology' },
  { icon: '💼', name: 'Business' },
  { icon: '📊', name: 'Accounts' },
  { icon: '📈', name: 'Economics' },
  { icon: '🎓', name: 'English' },
  { icon: '🌍', name: 'Geography' },
  { icon: '🏛️', name: 'History' },
  { icon: '🔢', name: 'Maths' }
]

function HomePage() {
  const navigate = useNavigate();
  const [isBookDemoOpen, setIsBookDemoOpen] = React.useState(false);

  const openBookDemo = () => {
    setIsBookDemoOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeBookDemo = () => {
    setIsBookDemoOpen(false);
    document.body.style.overflow = '';
  };



  return (
    <div className="flex flex-col min-h-screen font-sans">
      <main className="flex-1 flex items-center justify-center">
        <div className="flex flex-col max-w-7xl w-full px-8">
          <div className="flex items-center justify-between gap-16 p-4 md:flex-row flex-col">
            <div className="flex-1 flex justify-center">
              <img src={flipped} alt="Cute Robot" className="max-w-full h-auto" />
            </div>
            <div className="flex-1 flex flex-col gap-8 p-8">
              <h1 className="text-4xl font-bold text-[#1a237e] leading-tight">
                We're not a coaching center. We're private tuitions tailored to you.
              </h1>
              <div className="flex flex-col gap-4 max-w-xs">
                <button className="bg-[#FFD600] text-black font-bold py-4 px-4 rounded-xl uppercase" onClick={openBookDemo}>BOOK DEMO</button>
                <button className="bg-white text-[#1a237e] border border-[#1a237e] font-bold py-4 px-4 rounded-xl uppercase">LOG-IN</button>
              </div>
            </div>
          </div>
          <div id="subjects" className="flex items-center gap-4 mt-16 relative">
            <button className="w-10 h-10 border border-gray-200 rounded-full bg-white text-gray-600 text-2xl flex items-center justify-center cursor-pointer hover:bg-gray-100 hover:text-blue-600 hover:border-blue-600 transition-all z-10">‹</button>
            <div className="flex gap-4 overflow-x-auto py-4 px-4 bg-white rounded-lg shadow-sm flex-1 no-scrollbar">
              {subjects.map((subject, index) => (
                <button key={index} className="flex items-center gap-3 py-3 px-5 border border-gray-200 rounded-full bg-white text-gray-700 text-base whitespace-nowrap cursor-pointer hover:bg-gray-50 hover:border-blue-600 hover:text-blue-600 hover:-translate-y-0.5 hover:shadow-sm transition-all font-medium">
                  <span className="text-xl flex items-center justify-center w-8 h-8 bg-gray-50 rounded-full transition-all">{subject.icon}</span>
                  <span className="font-medium">{subject.name}</span>
                </button>
              ))}
            </div>
            <button className="w-10 h-10 border border-gray-200 rounded-full bg-white text-gray-600 text-2xl flex items-center justify-center cursor-pointer hover:bg-gray-100 hover:text-blue-600 hover:border-blue-600 transition-all z-10">›</button>
          </div>

          <div className="mt-16 flex justify-center">
            <iframe
              className="w-full max-w-4xl rounded-xl shadow-xl"
              height="480"
              src="https://www.youtube.com/embed/rU59_hKV-iA"
              title="Inkstall's Student APP | All-in-One Student Dashboard"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
{/* this is chnage */}
          <div className="relative bg-[#e3f0ff] mt-16 -mx-20 overflow-hidden py-16">
            <div className="container mx-auto px-8 flex md:flex-row flex-col items-center justify-between">
              <div className="md:max-w-md w-full md:pr-8 z-10 md:text-left text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a237e] leading-tight">
                  Learning Just<br className="hidden md:block" /> Got an<br className="hidden md:block" /> Upgrade
                </h2>
                <p className="text-lg text-gray-700 my-6 leading-relaxed">
                  With the new Inkstall Student App, studying is no longer a chore. From tracking progress to gamified tasks, it's everything students need in one dynamic app.
                </p>
                <div className="flex flex-col gap-4 mt-8 max-w-xs md:mx-0 mx-auto">
                  <button 
                    className="bg-[#ffcc00] text-black font-medium py-3 px-6 rounded-md hover:shadow-lg transition-all flex items-center justify-center"
                    onClick={() => window.open("https://apps.apple.com/in/app/inkstall-student/id6747891234")}
                  >
                    Download for iOS <span className="ml-2">↓</span>
                  </button>
                  <button 
                    className="bg-[#ffcc00] text-black font-medium py-3 px-6 rounded-md hover:shadow-lg transition-all flex items-center justify-center"
                    onClick={() => window.open("https://play.google.com/store/apps/details?id=com.inkstall.student")}
                  >
                    Download for Android <span className="ml-2">↓</span>
                  </button>
                </div>
              </div>
              <div className="md:w-3/5 w-full flex justify-end items-center mt-16 md:mt-0">
                <img 
                  src={phone} 
                  alt="Inkstall App on Phones" 
                  className="max-w-95% md:max-w-xl h-auto object-contain z-10 md:scale-110 md:translate-x-0 md:-translate-y-0" 
                />
              </div>
            </div>
          </div>

          <div className="py-16 px-8 bg-white">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-0.5 bg-[#ffd600]"></div>
              <h3 className="text-lg font-semibold text-[#1a237e] m-0">WHY CHOOSE US</h3>
            </div>

            <div className="flex flex-col gap-16">
              {/* Feature 1 */}
              <div className="flex items-center gap-16 md:flex-row flex-col p-8">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[#1a237e] mb-6 leading-tight">Study with Dedicated team of teachers</h2>
                  <ul className="list-none p-0 m-0">
                    <li className="flex items-center gap-4 mb-4 text-gray-700 text-lg"><span className="text-2xl text-[#1a237e]">👨‍🏫</span> Subject wise teachers</li>
                    <li className="flex items-center gap-4 mb-4 text-gray-700 text-lg"><span className="text-2xl text-[#1a237e]">📱</span> Use a service of inKstall for 24/7</li>
                    <li className="flex items-center gap-4 mb-4 text-gray-700 text-lg"><span className="text-2xl text-[#1a237e]">🎥</span> Live and Recorded lectures</li>
                    <li className="flex items-center gap-4 mb-4 text-gray-700 text-lg"><span className="text-2xl text-[#1a237e]">📝</span> Regular tests and examination</li>
                  </ul>
                </div>
                <div className="flex-1 flex justify-center items-center">
                  <img src={crocodile} alt="Friendly Teacher Character" className="max-w-full h-auto object-contain" />
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-center gap-16 md:flex-row-reverse flex-col p-8">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[#1a237e] mb-6 leading-tight">Online & On-Center</h2>
                  <p className="text-gray-700 text-lg leading-relaxed">Experience the best of both worlds: personalized sessions at our state-of-the-art learning center or via our powered digital platform. In every class—whether face-to-face or live video—expert tutors leverage interactive tools, instant feedback, and real-time progress tracking to adapt to your strengths, pace, and goals. The result? Faster mastery, deeper understanding, and measurable growth, wherever you learn.</p>
                </div>
                <div className="flex-1 flex justify-center items-center">
                  <img src={ant} alt="Interactive Learning Character" className="max-w-full h-auto object-contain" />
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-center gap-16 md:flex-row flex-col p-8">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[#1a237e] mb-6 leading-tight">Learning that fits you</h2>
                  <p className="text-gray-700 text-lg leading-relaxed">At Inkstall, we understand that every student has unique needs and learning preferences. That's why we offer flexible learning paths that allow you to customize your educational experience.</p>
                </div>
                <div className="flex-1 flex justify-center items-center">
                  <img src={star} alt="Personalized Learning Character" className="max-w-full h-auto object-contain" />
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex items-center gap-16 md:flex-row-reverse flex-col p-8">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[#1a237e] mb-6 leading-tight">Continuous Feedback Mechanism</h2>
                  <p className="text-gray-700 text-lg leading-relaxed">Our Continuous Feedback Mechanism ensures that students receive timely assessments and constructive feedback throughout their learning journey</p>
                </div>
                <div className="flex-1 flex justify-center items-center">
                  <img src={alien} alt="Feedback System Character" className="max-w-full h-auto object-contain" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#ffd600] py-12 px-8 mt-16 -mx-20 min-h-[600px] relative overflow-hidden">
            {/* Characters positioned on sides */}
            <div className="absolute inset-0 pointer-events-none">
              <img 
                src={girl} 
                alt="Girl character" 
                className="absolute bottom-0 left-[10%] w-auto h-[350px] object-contain z-10" 
              />
              <img 
                src={boy} 
                alt="Boy character" 
                className="absolute bottom-0 right-[10%] w-auto h-[350px] object-contain z-10" 
              />
            </div>
            
            {/* Centered content */}
            <div className="flex flex-col items-center justify-center pt-8 pb-20 relative z-20">
              <h1 className="text-6xl font-extrabold text-[#00006f] mb-12 text-center">
                Learning At<br />Your Fingertips
              </h1>
              <button 
                className="bg-white text-[#00006f] font-bold py-3 px-16 rounded-md shadow-md hover:shadow-lg transition-all text-lg uppercase tracking-wider"
                onClick={openBookDemo}
                style={{boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}}
              >
                BOOK DEMO
              </button>
            </div>
          </div>

          <div id="languages" className="bg-[#0e0b3d] py-24 px-8 mt-0 -mx-20 min-h-[600px] flex flex-col items-center justify-center relative overflow-hidden text-center">
            <div className="max-w-4xl z-10 relative">
              <h2 className="text-5xl font-extrabold text-[#ffd600] leading-tight mb-4">Learn Spanish & French</h2>
              <p className="text-2xl text-white/90 font-medium mb-12">Master Languages with Fun</p>
              <div className="flex flex-wrap gap-6 mb-12 justify-center max-w-xl mx-auto">
                <span className="bg-white/10 text-white py-4 px-8 rounded-full flex items-center gap-3 backdrop-blur-sm border border-white/20 text-lg font-medium">✨ Interactive Learning</span>
                <span className="bg-white/10 text-white py-4 px-8 rounded-full flex items-center gap-3 backdrop-blur-sm border border-white/20 text-lg font-medium">🎯 Personalized Path</span>
                <span className="bg-white/10 text-white py-4 px-8 rounded-full flex items-center gap-3 backdrop-blur-sm border border-white/20 text-lg font-medium">⭐ Native Speakers</span>
              </div>
              <button className="bg-[#ffd600] text-[#0e0b3d] border-none py-5 px-16 text-xl font-bold rounded-xl shadow-lg transition-all hover:bg-[#fcc400] uppercase tracking-wide">Start Learning Now</button>
            </div>
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-48 h-48 rounded-full opacity-10 bg-gradient-to-br from-yellow-400 to-yellow-600 top-[10%] left-[10%] animate-float-slow"></div>
                <div className="absolute w-72 h-72 rounded-full opacity-10 bg-gradient-to-br from-yellow-400 to-yellow-600 top-[50%] right-[5%] animate-float-slow-reverse"></div>
                <div className="absolute w-36 h-36 rounded-full opacity-10 bg-gradient-to-br from-yellow-400 to-yellow-600 bottom-[15%] left-[15%] animate-float-medium"></div>
              </div>
              <div className="absolute inset-0 flex justify-between items-end px-16">
                <img src={panda} alt="Panda character" className="h-96 transform -translate-x-1/4 translate-y-1/5 filter drop-shadow-2xl" />
                <img src={boy} alt="Boy character" className="h-96 transform translate-x-1/4 translate-y-1/5 filter drop-shadow-2xl" />
              </div>
            </div>
          </div>

          <div className="flex flex-col mt-16">
            {/* Phonics Card */}
            <div id="phonics" className="bg-white rounded-3xl p-16 flex items-center justify-between gap-32 shadow-none overflow-hidden relative min-h-[400px] max-w-7xl mx-auto mb-8 bg-gradient-to-r from-white to-white/97">
              <div className="flex-1 max-w-3/5">
                <h2 className="text-4xl font-extrabold text-[#0e0b3d] mb-6 leading-tight bg-gradient-to-r from-[#0e0b3d] to-[#1a237e] bg-clip-text text-transparent">
                  Phonics with Inkstall
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed opacity-85 font-normal mb-10 max-w-lg">
                  Our phonics program focuses on sound recognition and word formation, setting students up for success in reading and language skills.
                </p>
                <button 
                  className="bg-[#ffd600] text-[#0e0b3d] border-none py-5 px-10 text-lg font-bold rounded-xl shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg bg-gradient-to-r from-[#ffd600] to-[#ffcd00] min-w-[220px] tracking-wide"
                  onClick={() => navigate('/phonics')}
                >
                  Get Started Today
                </button>
              </div>
              <div className="flex-1 flex justify-center items-center">
                <img src={owl} alt="Owl character" className="h-96 w-auto object-contain -mr-16 -mb-16 filter drop-shadow-lg transform scale-125 -translate-x-5 hover:scale-[1.28] transition-transform animate-float-6s" />
              </div>
            </div>

            {/* English Test Card */}
            <div id="english" className="bg-white rounded-3xl p-16 flex flex-row-reverse items-center justify-between gap-16 shadow-none overflow-hidden relative min-h-[400px] max-w-7xl mx-auto mb-8 bg-gradient-to-l from-white to-white/97">
              <div className="flex-1 max-w-3/5">
                <h2 className="text-4xl font-extrabold text-[#0e0b3d] mb-6 leading-tight bg-gradient-to-r from-[#0e0b3d] to-[#1a237e] bg-clip-text text-transparent">
                  inKstall English Test
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed opacity-85 font-normal mb-10 max-w-lg">
                  Our quick, reliable, and affordable English test combines advanced AI with the latest assessment science, allowing anyone to assess their English skills accurately, wherever and whenever they're most comfortable.
                </p>
                <button 
                  className="bg-[#ffd600] text-[#0e0b3d] border-none py-5 px-10 text-lg font-bold rounded-xl shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg bg-gradient-to-r from-[#ffd600] to-[#ffcd00] min-w-[220px] tracking-wide"
                  onClick={() => navigate('/english-certificate')}
                >
                  Earn Your English Certification
                </button>
              </div>
              <div className="flex-1 flex justify-center items-center">
                <img src={doll} alt="Doll character" className="h-96 w-auto object-contain -ml-4 -mb-4 filter drop-shadow-lg transform scale-125 -translate-x-5 hover:scale-[1.28] transition-transform animate-float-6s" />
              </div>
            </div>

            {/* Schools Card */}
            <div id="schools" className="bg-white rounded-3xl p-16 flex items-center justify-between gap-32 shadow-none overflow-hidden relative min-h-[400px] max-w-7xl mx-auto mb-8 bg-gradient-to-r from-white to-white/97">
              <div className="flex-1 max-w-3/5">
                <h2 className="text-4xl font-extrabold text-[#0e0b3d] mb-6 leading-tight bg-gradient-to-r from-[#0e0b3d] to-[#1a237e] bg-clip-text text-transparent">
                  inKstall for Schools
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed opacity-85 font-normal mb-10 max-w-lg">
                  Unlock powerful resources to help your students thrive in language learning. Whether in the classroom or at home, our free tools make it easier for teachers to guide their students through their learning journey.
                </p>
                <button 
                  className="bg-[#ffd600] text-[#0e0b3d] border-none py-5 px-10 text-lg font-bold rounded-xl shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg bg-gradient-to-r from-[#ffd600] to-[#ffcd00] min-w-[220px] tracking-wide"
                  onClick={() => navigate('/teacher-resources')}
                >
                  Explore Teacher Resources
                </button>
              </div>
              <div className="flex-1 flex justify-center items-center">
                <img src={tiger} alt="Tiger character" className="h-96 w-auto object-contain -mr-16 -mb-16 filter drop-shadow-lg transform scale-125 -translate-x-5 hover:scale-[1.28] transition-transform animate-float-6s" />
              </div>
            </div>

            {/* Math Card */}
            <div id="math" className="bg-white rounded-3xl p-16 flex flex-row-reverse items-center justify-between gap-16 shadow-none overflow-hidden relative min-h-[400px] max-w-7xl mx-auto mb-8 bg-gradient-to-l from-white to-white/97">
              <div className="flex-1 max-w-3/5">
                <h2 className="text-4xl font-extrabold text-[#0e0b3d] mb-6 leading-tight bg-gradient-to-r from-[#0e0b3d] to-[#1a237e] bg-clip-text text-transparent">
                  inKstall Math
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed opacity-85 font-normal mb-10 max-w-lg">
                  Our engaging, bite-sized math lessons help students stay ahead in class while adults can sharpen their mental math skills. Whether for school or personal growth, our approach makes learning math enjoyable and effective.
                </p>
                <button 
                  className="bg-[#ffd600] text-[#0e0b3d] border-none py-5 px-10 text-lg font-bold rounded-xl shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg bg-gradient-to-r from-[#ffd600] to-[#ffcd00] min-w-[220px] tracking-wide"
                  onClick={() => navigate('/math')}
                >
                  Start Learning Math with inKstall
                </button>
              </div>
              <div className="flex-1 flex justify-center items-center">
                <img src={panda} alt="Panda character" className="h-96 w-auto object-contain -ml-4 -mb-4 filter drop-shadow-lg transform scale-125 -translate-x-5 hover:scale-[1.28] transition-transform animate-float-6s" />
              </div>
              <div className="before:content-[''] before:absolute before:top-8 before:right-8 before:w-1.5 before:h-1.5 before:rounded-full before:opacity-40 before:bg-[#ffd600] before:animate-float-4s"></div>
              <div className="after:content-[''] after:absolute after:bottom-12 after:right-[40%] after:w-1 after:h-1 after:rounded-full after:opacity-40 after:bg-[#ffd600] after:animate-float-delay-4s"></div>
            </div>
          </div>
        </div>
        
      </main>
      {isBookDemoOpen && <BookDemo onClose={closeBookDemo} />}
    </div>
  )
}

export default HomePage
