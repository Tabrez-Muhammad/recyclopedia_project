
import React, {useState} from 'react';
export default function SearchBar({onSearch, history}){
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  return (
    <div style={{position:'relative'}}>
      <input className="search-input" placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} />
      <button className="btn" style={{marginLeft:8}} onClick={()=>{ onSearch(q); setOpen(false); }}>Search</button>
      <div style={{position:'absolute', right:0, top:46, background:'#fff', padding:8, borderRadius:8, display: open ? 'block' : 'none' }}>
        <div style={{fontWeight:700}}>Previous searches</div>
        {history.map((h,i)=> <div key={i} style={{padding:'6px 0', cursor:'pointer'}} onClick={()=>{ setQ(h); onSearch(h); }}>{h}</div>)}
      </div>
    </div>
  );
}
