
import { useState } from 'react'

import {BrowserRouter, Routes, Route} from "react-router-dom"
import './App.css'
import NavBar from './components/NavBar/NavBar'
import Shop from './Pages/Shop'
import ShopCategory from './Pages/ShopCategory'
import LoginSingUp from './Pages/LoginSingUp'
import Cart from './Pages/Cart'
import Product from './Pages/Product'
import Footer from './components/Footer/Footer'
import ShopContextProvider from './Context/ShopContext'
import men_banner from './components/Assets/banner_mens.png'
import women_banner from './components/Assets/banner_women.png'
import kid_banner from './components/Assets/banner_kids.png'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <BrowserRouter>
      <NavBar/>
        <Routes>
          <Route path="/" element={<Shop/>} />
          <Route path='/Mens' element={<ShopCategory banner={men_banner} category="men"/>}/>
          <Route path='/Womens' element={<ShopCategory banner={women_banner} category="women"/>}/>
          <Route path='/Kids' element={<ShopCategory banner={kid_banner} category="kids"/>}/>
          <Route path="/Login" element={<LoginSingUp/>} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/Cart" element={<Cart/>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
