// src/components/ThreadList.jsx
import React, { useEffect, useState } from "react";

export const ThreadList = () => {
  const [threads, setThreads] = useState([]); // スレッド一覧を入れる箱

  useEffect(() => {
    fetch("https://railway.bulletinboard.techtrain.dev/threads?offset=0") // データください！
      .then((res) => res.json()) // JSONをJSに変える
      .then((data) => {setThreads(data);})
      .catch((err) => {
        console.error("エラー:", err); // エラーが出たら表示
      });
  }, []); // 初めて表示されたときだけ実行

  return (
  <div className="subtitle">
    <p>新着スレッド</p>
    {threads.map((thread) => (
      <div key={thread.id} className="thread-box">
        {thread.title}
      </div>
    ))}
  </div>
);
};
