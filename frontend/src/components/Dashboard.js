
import React, {useState, useEffect} from 'react';
import Sidebar from './Sidebar';
import SearchBar from './SearchBar';
import SearchResults from './SearchResults';

export default function Dashboard({account}){
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState(()=> JSON.parse(localStorage.getItem('searchHistory')||'[]'));
  const [result, setResult] = useState(null);

  const doSearch = (q)=>{
    if(!q) return;
    const h = [q,...history.filter(x=>x!==q)].slice(0,10);
    setHistory(h);
    localStorage.setItem('searchHistory', JSON.stringify(h));
    // mimic api response
    setResult({term:q, image:'/placeholder_plastic.jpg', description:`Information about ${q}`, rates:[{weightKg:1,price:20}]});
  };

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="content">
        <div className="topbar">
          <SearchBar onSearch={doSearch} history={history} />
        </div>
        {!result && <div style={{marginTop:40}}>Welcome, {account?.name || 'user'}. Use search to find items (e.g. plastic).</div>}
        {result && <SearchResults result={result} />}
      </div>
    </div>
  );
}
