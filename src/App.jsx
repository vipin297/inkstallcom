import { Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './HomePage';
import Footer from './Footer';
import GetStartedToday from './Buttons/GetStartedToday';
import EnglishCertificate from './Buttons/EnglishCertificate';
import ExploreTeacherResources from './Buttons/ExploreTeacherResources';
import StartLearningWithMath from './Buttons/StartLearningwithMath';
import Navbar from './Navbar';
import Teacherform from './Form/Teacherform';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/phonics" element={<GetStartedToday />} />
                <Route path="/english-certificate" element={<EnglishCertificate />} />
                <Route path="/teacher-resources" element={<ExploreTeacherResources />} />
                <Route path="/math" element={<StartLearningWithMath />} />
        <Route path="/teacher-form" element={<Teacherform />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App
