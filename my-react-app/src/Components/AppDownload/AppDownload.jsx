import React from 'react'
import { assets } from '../../assets/assets'
import './AppDownload.css'

const AppDownload = () => {
  return (
    <div className='app-download' id='app-download'>
        <p>Download the app now <br/> Tomato app</p>
        <div className='app-download-platform'>
            <img src={assets.app_store} alt="apple" />
            <img src={assets.play_store} alt="google" />
        </div>
    </div>
  )
}

export default AppDownload
