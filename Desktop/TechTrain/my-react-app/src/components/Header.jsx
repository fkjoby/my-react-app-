// src/components/Header.jsx
import { useState } from "react";
import { NewThreadList } from "./NewThreadList";

export const Header = () => {
  const [showNewThread, setShowNewThread] = useState(false);
  const onClickButton =()=>{
    setShowNewThread(true);
  };
  return (
    <div className="area">
      <h1 className="title">掲示板</h1>
      <button onClick={onClickButton}>スレッドをたてる</button>
      {showNewThread && <NewThreadList />} 
    </div>
   
  );
};
