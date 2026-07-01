import { useState,useEffect } from "react";

import { db } from "../firebase";

import {
collection,
addDoc,
getDocs
} from "firebase/firestore";



export default function Chat(){


const [msg,setMsg]=useState("");

const [chats,setChats]=useState([]);



// LOAD MESSAGES 💬

async function loadChats(){

const snap =
await getDocs(
collection(db,"chats")
);


let arr=[];


snap.forEach((d)=>{

arr.push({
id:d.id,
...d.data()
});

});


setChats(arr);

}



useEffect(()=>{

loadChats();

},[]);




// SEND MESSAGE 🚀

async function sendMsg(){


if(!msg)return;


await addDoc(
collection(db,"chats"),
{

user:"VibeWorld User",

message:msg,

time:Date.now()

}

);


setMsg("");

loadChats();


}





return(

<div>


<h1>💬 Chat</h1>


<div>

{chats.map((c)=>(


<div

key={c.id}

style={{

border:"1px solid gray",

borderRadius:"15px",

padding:"10px",

margin:"10px"

}}

>


<h4>👤 {c.user}</h4>

<p>{c.message}</p>


</div>


))}

</div>




<input

placeholder="Write message..."

value={msg}

onChange={(e)=>
setMsg(e.target.value)
}

/>


<button onClick={sendMsg}>

Send 🚀

</button>



</div>

)

}
