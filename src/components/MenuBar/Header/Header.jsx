
import React from 'react'
import {Link, NavLink } from 'react-router-dom'
// সব গুলা টাগ এক সাথে ধরতে ctrl+shift+L 
const Header = () => {
  return (
    <div className="header">
      <div className="container">
        <div className="menu">
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <li><NavLink to="/team">Team</NavLink></li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Header
/* doren amra ekjon team member er profile a jabo tahole amader to ekta profile page open korte hobe age then team member er profile a jabo tai na? */