
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import BlogDetails from './pages/BlogDetails';
import NotFound from './pages/NotFound';

function App() {
  return (
<BrowserRouter>
<Navbar/>
<main>
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/blog/:id' element={<BlogDetails/>}/>

    <Route path='*' element={<NotFound/>}/>
  </Routes>



</main>

<Footer/>
</BrowserRouter>
  );
}

export default App;
