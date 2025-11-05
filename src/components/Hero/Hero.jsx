import React from 'react'
import "./Hero.css"
import arrow from '../Assets/arrow.png'
import hero_image from '../Assets/hero_image.png'
import hand_icon from '../Assets/hand_icon.png'

export default function Hero() {
  return (
    <div className='hero'>
      <div className='left_hero'>
        <h2>NEW ARRIVALS ONLY</h2>
        <p className='hero-hand-icon'>new <img src={hand_icon} alt="" /></p>
        <p>collections <br /> for everyone</p>
        <button className='hero-latest-btn'>Latest Collection <img src={arrow} alt="" /></button>
      </div>
      <img src={hero_image} alt="" />
    </div>
  )
}
