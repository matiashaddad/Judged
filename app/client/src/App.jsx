import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { HelpRequest } from './pages/HelpRequest';
import { ProcedureOverview } from './pages/ProcedureOverview';
import { ProcedureDetail } from './pages/ProcedureDetail';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';

function App() {
  return (
    <div className='w-full h-full flex flex-col justify-between'>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/help-request' element={<HelpRequest />} />
        <Route path='/procedures' >
          <Route index element={<ProcedureOverview />} />
          <Route path=':category' element={<ProcedureDetail />} />
        </Route>
      </Routes>
      <Footer />
    </div>
  )
}

export default App
