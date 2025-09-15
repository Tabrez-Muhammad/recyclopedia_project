
import React, {useState} from 'react';
import UploadModal from './UploadModal';

export default function SearchResults({result}){
  const [uploadOpen, setUploadOpen] = useState(false);
  const [value, setValue] = useState(null);
  return (
    <div>
      <h2>{result.term}</h2>
      <img src="https://images.unsplash.com/photo-1588617565013-1d530b1a1e2d?w=800&q=60" alt={result.term} className="photo" onClick={()=> setUploadOpen(true)} />
      <p style={{marginTop:12}}>{result.description}</p>
      {value && <div className="result-card">Estimated value: ₹{value.toFixed(2)}</div>}
      <div style={{marginTop:18}}>
        <h4>Nearby retailers</h4>
        <div className="retailers">
          <div className="retail"><strong>GreenBuyers</strong><div>Phone: +91 98765 43210</div><div>Address: 12 Market Rd</div></div>
          <div className="retail"><strong>RecycleHub</strong><div>Phone: +91 91234 56789</div><div>Address: 55 Industrial Park</div></div>
        </div>
      </div>

      {uploadOpen && <UploadModal onClose={()=> setUploadOpen(false)} onValue={(v)=> setValue(v)} rates={result.rates} />}
    </div>
  );
}
