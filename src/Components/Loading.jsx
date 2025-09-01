import React from 'react'
import loadingGif from '../assets/loading.gif';

const Loading = () => {
  return (
    <div className="loading-alert">
      <img src={loadingGif} alt="Loading..." className="loading-gif" />
      <div>Loading...</div>
    </div>
  )
}

export default Loading
