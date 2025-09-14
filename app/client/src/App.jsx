import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { HelpRequest } from './pages/HelpRequest';
import { ProcedureOverview } from './pages/ProcedureOverview';
import { ProcedureDetail } from './pages/ProcedureDetail';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { StepsOverview } from './pages/StepsOverview';

function App() {
  return (
    <div className='w-full min-h-[100vh] flex flex-col justify-between bg-off-white'>
      <Header />
      <div className='w-full min-h-full flex flex-col justify-between'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/help-request' element={<HelpRequest />} />
          <Route path='/procedures' >
            <Route index element={<ProcedureOverview />} />
            <Route path=':category' element={<ProcedureDetail />} />
            <Route path=':category/:topic' element={<StepsOverview />} />
          </Route>
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App
