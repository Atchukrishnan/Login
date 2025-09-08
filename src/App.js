import Login from './components/Login';
import Signup from './components/Signup';
import{ BrowserRouter, Routes, Route }  from 'react-router-dom'
import Success from './components/Success';


function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}></Route>
        <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/success' element={<Success/>}/>
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
