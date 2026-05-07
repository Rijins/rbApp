
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './Pages/LandingPage'
import Resume from './Pages/Resume'
import Form from './Pages/Form'
import History from './Pages/History'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Pnf from './Pages/Pnf'

function App() {


  return (
    <>

      <Header />

      <div className='app-container'>
        <div className="content">

        <Routes>
          <Route path='' element={<LandingPage />} />
          <Route path='resume-genarator' element={<Resume />} />
          <Route path='form' element={<Form />} />
          <Route path='history' element={<History />} />


          {/* for invalid url  */}
          <Route path='/*' element={<Pnf />} />
        </Routes>
        </div>
      </div>


      <Footer />


    </>
  )
}

export default App
