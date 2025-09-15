
import React, {useState, useRef} from 'react';

export default function PersonalDetails({onSubmitted}){
  const [form, setForm] = useState({name:'', address:'', contact:'', email:''});
  const innerRef = useRef();
  const handleSubmit = (e)=>{
    e.preventDefault();
    // flip animation simulated by adding class to parent
    onSubmitted(form);
  };
  return (
    <div className="container">
      <div className="flip-card" style={{maxWidth:520, margin:'40px auto'}}>
        <div className={"flip-inner"} ref={innerRef}>
          <div className="flip-front">
            <div className="login-wrap">
              <h3>Personal details</h3>
              <form onSubmit={handleSubmit}>
                <input className="input" placeholder="NAME" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
                <input className="input" placeholder="ADDRESS" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
                <input className="input" placeholder="CONTACT NUMBER" value={form.contact} onChange={e=>setForm({...form, contact:e.target.value})} />
                <input className="input" placeholder="MAIL ID" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
                <div style={{display:'flex', justifyContent:'flex-end', marginTop:12}}>
                  <button className="btn" type="submit" onClick={()=>{
                    // trigger flip by adding class to .flip-inner
                    const el = innerRef.current;
                    if(el) el.classList.add('flipped');
                    setTimeout(()=>{},800);
                  }}>Submit</button>
                </div>
              </form>
            </div>
          </div>
          <div className="flip-back">
            <div className="login-wrap">
              <h3>Preparing...</h3>
              <p>Flipping to username setup</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
