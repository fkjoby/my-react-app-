// src/App.jsx
import './App.css';
import React from "react";
import { ThreadList } from "./components/ThreadList";
import { Header } from './components/Header';
import { NewThreadList } from './components/NewThreadList';
 

export const App = () => {
  
  return (
    <div className='Main'>
      <Header />
      <ThreadList />
    </div>
   
  );
}
  
