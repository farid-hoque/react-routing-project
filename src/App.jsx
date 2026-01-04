


import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/FooterBar/Footer/Footer'
import Header from './components/MenuBar/Header/Header'
import Homepage from './pages/Homepage'
import Aboutpage from './pages/Aboutpage'
import Contactpage from './pages/Contactpage'
import Teampage from './pages/Teampage'
import Profilepage from './pages/Profilepage'
/** shift+alt+down=uporer line coppy autometic */
function App() {


  return (
    <>
      {/* <BrowserRouter> */}
      {/* <Header /> */}


      <div className="container">
        {/* <Homepage /> */}
        {/* For  Make project */}
        <Routes>
          <Route path='/' element={<Homepage />} />
          {/* <Route path='/about' element={<Aboutpage />} /> */}
          {/* <Route path='/contact' element={<Contactpage />} /> */}
          {/* <Route path='/team' element={<Teampage />} /> */}
          {/* <Route path='/team/:username/:location' element={<Profilepage />} /> */}
          <Route path='/profile/:username' element={<Profilepage/> } />
        </Routes>

      </div>


      {/* <Footer /> */}
      {/* </BrowserRouter> */}
    </>
  )
}

export default App
/* doren amra ekjon team member er profile a jabo tahole amader to ekta profile page open korte hobe age then team member er profile a jabo tai na? */