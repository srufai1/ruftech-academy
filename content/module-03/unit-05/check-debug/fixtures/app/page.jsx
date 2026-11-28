"use client";
import {useState} from "react";

const key = "practice-mark";
export default function Page() {
  const [text, setText] = useState(() => typeof window === "undefined" ? "" : JSON.parse(localStorage.getItem(key) ?? '""'));
  const [error, setError] = useState("");
  function change(value) {
    setText(value);
    localStorage.setItem(key, JSON.stringify(value));
    setError(value !== "" && (!/^\d+$/.test(value) || Number(value) > 15) ? "Max 15" : "");
  }
  return <><h1>Practice mark</h1><label htmlFor="mark">Mark</label>
    <input style={{height:44}} id="mark" value={text} onChange={e=>change(e.target.value)}/>
    <p>Draft: {text || "blank"}</p><p>{error}</p></>;
}
