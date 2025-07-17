// src/components/BackgroundVideo.jsx
import React from 'react';

const BackgroundVideo = () => {
  return (
    <>
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          zIndex: -1,
          opacity: 0.4,
        }}
      >
        <source src="/images/weather-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Optional overlay for darkening */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.1)', // ✅ much clearer
          zIndex: -1,
          opacity: 1,
        }}
      />
    </>
  );
};

export default BackgroundVideo;
