
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import AddProduct from './components/AddProduct';
import GetProducts from './components/GetProducts';
import MpesaPayment from './components/MpesaPayment';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import { BrowserRouter,Route,Routes,Link } from 'react-router-dom';
import NavBar from './components/NavBar';
function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header bg-danger">
        <h1 className='display-3 p-2 text-center fw-bold text-dark'>sokogarden - Buy & SellOnline</h1>
      </header>
      <NavBar/>
      <Routes>
        <Route path="/addproduct" element ={<AddProduct/>} />
        <Route path="/" element={<GetProducts/>}/>
        <Route path="/mpesapayment" element={<MpesaPayment/>} />
        <Route path="/signin" element={<SignIn/>} />
        <Route path="/signup" element={<SignUp/>} />
      </Routes>

    </div>
    </BrowserRouter>
  );
}

export default App;
