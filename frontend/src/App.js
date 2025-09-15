
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import DescriptionBlock from './components/DescriptionBlock';
import Login from './components/Login';
import PersonalDetails from './components/PersonalDetails';
import Username from './components/Username';
import Dashboard from './components/Dashboard';

export default function App(){
  const [page, setPage] = useState('landing'); // landing, login, personal, username, dashboard
  const [account, setAccount] = useState(null);

  
  useEffect(()=>{
    const onScroll = () => {
      const root = document.documentElement;
      root.style.setProperty('--scrollY', window.scrollY);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return ()=> window.removeEventListener('scroll', onScroll);
  },[]);

  return (
    <div className="app">
      <Header />
      {page === 'landing' && <DescriptionBlock onGetStarted={()=> setPage('login')} />}
      {page === 'login' && <Login onLoginSuccess={()=> setPage('personal')} />}
      {page === 'personal' && <PersonalDetails onSubmitted={(data)=> { setAccount(data); setPage('username'); }} />}
      {page === 'username' && <Username onCreated={(username)=> { setAccount({...account, username}); setPage('dashboard'); }} />}
      {page === 'dashboard' && <Dashboard account={account} />}
      <footer className="footer">© Recyclopedia</footer>
    </div>
  );
}
