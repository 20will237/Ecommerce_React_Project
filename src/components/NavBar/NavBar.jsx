import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import "./NavBar.css"
import logo from "../Assets/logo.png"
import cart_icon from "../Assets/cart_icon.png"

export default function NavBar() {
    const [menu,setMenu] = useState("Shop")
  return (
    <div className='header'>
      <nav className='nav'>
        <div className='logo'>
            <img src={logo} alt="" />
            <p>SHOPPER</p>
        </div>
        <ul>
            <li onClick={() =>{setMenu("Shop")}}> <Link to='/' > Shop </Link>{menu === "Shop" && <hr />}</li>
            <li onClick={() =>{setMenu("Men")}}> <Link to='/Mens' > Men </Link>{menu === "Men" && <hr />}</li>
            <li onClick={() =>{setMenu("Women")}}> <Link to='/Womens' > Women </Link>{menu === "Women" && <hr />}</li>
            <li onClick={() =>{setMenu("Kids")}}> <Link to='/Kids' > kids </Link>{menu === "Kids" && <hr />}</li>
        </ul>
        <div className='nav_right'>
            <Link to='/Login'><button>Login</button></Link>
            <Link to='/Cart'>
              <div className='cart'>
                  <img src={cart_icon} alt="" />
                  <span className='nav-cart-count'>0</span>
              </div>
            </Link>
            
        </div>
      </nav>
    </div>
  )
}
