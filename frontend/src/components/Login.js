
import React, {useState} from 'react';
export default function Login({onLoginSuccess}){
  const [step, setStep] = useState(0); // 0 show google + email, 1 ask password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <div className="container">
      <div className="login-wrap">
        <h3>Sign in</h3>
        <div style={{marginTop:12}}>
          <div className="google-btn" onClick={()=> { alert('Mock Google Sign-in (not implemented)'); onLoginSuccess(); }}>
            <img src="https://www.gstatic.com/images/branding/product/1x/gsa_android_64.png" alt="g" width="20" height="20" />
            <div>Sign in with Google</div>
          </div>
        </div>
        <hr style={{margin:'16px 0'}} />
        {step === 0 && (
          <>
            <label>Or sign in with email</label>
            <input className="input" placeholder="you@gmail.com" value={email} onChange={e=>setEmail(e.target.value)} />
            <div style={{display:'flex', justifyContent:'flex-end', marginTop:12}}>
              <button className="btn" onClick={()=> { if(!email.includes('@')){ alert('enter valid gmail'); return;} setStep(1); }}>Next</button>
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <label>Enter password for {email}</label>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
            <div style={{display:'flex', justifyContent:'flex-end', marginTop:12}}>
              <button className="btn" onClick={()=> { if(password.length<4){ alert('password short'); return;} onLoginSuccess(); }}>Sign in</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
