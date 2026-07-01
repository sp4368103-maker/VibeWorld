import { useState } from "react";

export default function Chat(){

const [msg,setMsg] = useState("");
const [messages,setMessages] = useState([]);

function sendMessage(){

if(!msg) return;

setMessages([
...messages,
{
id:Date.now(),
text:msg
}
]);

setMsg("");

}


return(

<div>

<h1>💬 Chat</h1>


<div
style={{
border:"1px solid gray",
height:"350px",
padding:"10px",
overflow:"auto",
borderRadius:"15px"
}}
>


{messages.map((m)=>(

<p key={m.id}>

👤 {m.text}

</p>

))}


</div>


<br/>


<input

placeholder="Message..."

value={msg}

onChange={(e)=>setMsg(e.target.value)}

/>


<button onClick={sendMessage}>

Send 🚀

</button>


</div>

)

}
