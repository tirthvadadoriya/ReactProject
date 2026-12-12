import React from 'react'

function Video({ className = '' }) {
  return (
    <div className={`h-full w-full ${className}`}>
        <video className={`h-full w-full object-cover ${className}`} autoPlay loop muted src="/background%20video.mp4"></video>
    </div>
  )
}

export default Video