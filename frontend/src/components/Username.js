
import React, {useState, useEffect} from 'react';
export default function Username({onCreated}){
  const [username, setUsername] = useState('');
  const [created, setCreated] = useState(false);
  const handleCreate = ()=>{
    if(username.length<3){ alert('min 3 chars'); return; }
    setCreated(true);
    setTimeout(()=>{ onCreated(username); alert('Account created'); },600);
  };
  return (
    <div className="container">
      <div className="login-wrap" style={{maxWidth:520, margin:'40px auto'}}>
        <h3>Choose a username</h3>
        <input className="input" placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
        <div style={{display:'flex', justifyContent:'flex-end', marginTop:12}}>
          <button className="btn" onClick={handleCreate}>Create</button>
        </div>
      </div>
    </div>
  );
}
