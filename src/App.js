import { useState } from 'react';
import './App.css';
import {UC,LC,SC,NC} from "./data/charData"
function App() {
  let [uppercase,setUpperCase] = useState(false);
  let [lowercase,setLowerCase] = useState(false);
  let [numbers,setNumbers] = useState(false);
  let [symbols,setSymbols] = useState(false);
  let [passwordLen,setPasswordLen] = useState(10);
  let [pass,setPass] = useState();



  let checkPassword = () => {
    let p = "webtech";
    let n = p.charAt(Math.floor(Math.random()*p.length));
    console.log(n);
    let finalPass = '';
    let charSet = '';
     if(uppercase || lowercase || numbers || symbols){
       if(uppercase) charSet+=UC;
       if(lowercase) charSet+=LC;
       if(numbers) charSet+= NC;
       if(symbols) charSet+= SC;
     }else{
       alert("Please one Checkbox!......")
     }
     for(let i=0;i<=passwordLen;i++){
       finalPass+=charSet.charAt(Math.floor(Math.random()*charSet.length))
     }
    setPass(finalPass);
  }

  let copyPass = () => {
    navigator.clipboard.writeText(pass);
  }
  
  return (
  <>
    <div className='passwordBox'>
       <h2>Password Genrator</h2>
       <div className='passwordIn'>
        <input type="text"  value={pass} readOnly /><button onClick={copyPass}>Copy</button>
       </div>
       <div className='passLength'>
         <label>Password Length</label>
         <input type="number" max={20} min={10} value={passwordLen} onChange={(e)=>setPasswordLen(e.target.value)}/>
       </div>
        <div className='passLength'>
         <label>Including Uppercase</label>
         <input type="checkbox" checked={uppercase} onChange={()=>setUpperCase(!uppercase)}/>
       </div>
        <div className='passLength'>
         <label>Including LowerCase</label>
         <input type="checkbox" checked={lowercase} onChange={()=>setLowerCase(!lowercase)}/>
       </div>
        <div className='passLength'>
         <label>Including Numbers</label>
         <input type="checkbox" checked={numbers} onChange={()=>setNumbers(!numbers)}/>
       </div>
        <div className='passLength'>
         <label>Including Symbols</label>
         <input type="checkbox" max="20" checked={symbols} onChange={()=>setSymbols(!symbols)}/>
       </div>
       <button className='btn' onClick={checkPassword}>Genrate Passwod</button>
    </div>
  </>
  );
}

export default App;
