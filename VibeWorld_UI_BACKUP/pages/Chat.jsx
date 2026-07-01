import { useState,useEffect } from "react";

import { db } from "../firebase";

import {
collection,
addDoc,
getDocs
} from "firebase/firestore";

import { useUser } from "../context/UserContext";


export default function Chat(){

const {user}=useUser();

const [to,setTo]=useState("");

const [msg,setMsg]=useState("");

const [messages,setMessages]=useState([]);



// LOAD DM 📩

async function loadMessages(){

if(!user)return;


const snap =
await getDocs(
collection(db,"messages")
);


let arr=[];


snap.forEach((d)=>{

let data=d.data();


if(
data.from===user.email ||
data.to===user.email
){

arr.push({
id:d.id,
...data
});

}


});


setMessages(arr);


}



useEffect(()=>{

loadMessages();

},[user]);




// SEND MESSAGE 🚀

async function sendMessage(){


if(!msg || !to || !user)return;


await addDoc(
collection(db,"messages"),
{

from:user.email,

to:to,

text:msg,

time:Date.now()

}

);


setMsg("");

loadMessages();


}





return(

<div>


<h1>📩 Messages</h1>


<input

placeholder="Friend email"

value={to}

onChange={(e)=>setTo(e.target.value)}

/>


<br/><br/>


{messages.map((m)=>(

<div
key={m.id}
style={{
border:"1px solid gray",
borderRadius:"15px",
margin:"10px",
padding:"10px"
}}
>

<h4>
{m.from} ➡️ {m.to}
</h4>

<p>{m.text}</p>

</div>

))}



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
