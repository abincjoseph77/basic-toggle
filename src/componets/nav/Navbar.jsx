
import React from "react"
import './Nav.css'
import logo_dark from '../../assets/logo-black.png'
import logo_white from '../../assets/logo-white.png'

import day from '../../assets/day.png'
import night from '../../assets/night.png'

import search_b from '../../assets/search-b.png'
import search_w from '../../assets/search-w.png'

const Navbar = ({theam,SetThem}) => {

    const toggle_mode = ()=>{
        theam == 'light' ? SetThem('dark'):SetThem('light');
    }
  return (
    <div className="navbar">
        <img src={theam == 'light'? logo_dark :logo_white} alt="" className="logo" />

        <ul>
            <li>home</li>
            <li>Products</li>
            <li>Featchers</li>
            <li>About</li>
        </ul>

        <div className="search-box">
            <input  type="text" placeholder="Search" />
            <img src={theam=='light'? search_w:search_b} alt="" />
        </div>

        <img onClick={()=>{toggle_mode()}} src={theam=='light'?night:day} alt="" className="toggle-icone"/>
    </div>
  )
}
export default Navbar