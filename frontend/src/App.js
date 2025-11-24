import {BrowserRouter, Route, Routes} from 'react-router-dom';

import Login from './components/Login';
import Home from './components/Home';

import './App.css';

function App() {
  return(
    <BrowserRouter>
    <Routes>
          <Route exact path='/' element={<Home />} />
          <Route exact path='/login' element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;