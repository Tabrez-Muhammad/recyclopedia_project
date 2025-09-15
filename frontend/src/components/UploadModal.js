
import React, {useState} from 'react';
export default function UploadModal({onClose, onValue, rates}){
  const [file, setFile] = useState(null);
  const [weight, setWeight] = useState('');
  const compute = ()=>{
    const w = parseFloat(weight||0);
    const rate = rates[0].price;
    onValue(w * rate);
    onClose();
  };
  return (
    <div style={{position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div style={{background:'#fff', padding:20, borderRadius:8, width:420}}>
        <h4>Upload photo of item</h4>
        <input type="file" onChange={e=>setFile(e.target.files[0])} />
        <label style={{display:'block', marginTop:12}}>Enter weight (kg)</label>
        <input className="input" value={weight} onChange={e=>setWeight(e.target.value)} />
        <div style={{display:'flex', justifyContent:'flex-end', marginTop:12}}>
          <button className="btn" onClick={compute}>Submit</button>
        </div>
      </div>
    </div>
  );
}
