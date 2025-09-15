
import React from 'react';
export default function DescriptionBlock({onGetStarted}){
  return (
    <div className="description-wrap">
      <div className="description-block">
        <h2 style={{fontSize:42, margin:0}}>Welcome to Recyclopedia</h2>
        <p style={{marginTop:16, fontSize:18}}>Your pocket guide to recycling: identify materials, learn value, and find local buyers.</p>
        <div style={{flex:1}}></div>
        <button className="btn get-started" onClick={onGetStarted}>Get Started →</button>
      </div>
    </div>
  );
}
