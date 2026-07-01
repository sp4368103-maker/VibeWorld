import { useState,useEffect } from "react";

import { db } from "../firebase";

import {
collection,
getDocs,
addDoc
} from "firebase/firestore";

import { useUser } from "../context/UserContext";



export default function Notification(){


const {user}=useUser();

const [notifications,setNotifications]=useState([]);



// LOAD NOTIFICATIONS 🔔

async function loadNotifications(){


if(!user)return;


const snap =
await getDocs(
collection(db,"notifications")
);


let arr=[];


snap.forEach((d)=>{


let data=d.data();


if(data.to===user.email){

arr.push({
id:d.id,
...data
});

}


});


setNotifications(arr);


}




useEffect(()=>{

loadNotifications();

},[user]);






// TEST NOTIFICATION 🔔

async function createTest(){


if(!user)return;


await addDoc(
collection(db,"notifications"),
{

to:user.email,

message:"🔥 Welcome to VibeWorld",

time:Date.now()

}

);


loadNotifications();


}







return(

<div>


<h1>🔔 Notifications</h1>


<button onClick={createTest}>

Create Test Notification

</button>




{notifications.map((n)=>(


<div

key={n.id}

style={{

border:"1px solid gray",

borderRadius:"15px",

padding:"15px",

margin:"10px"

}}

>


<p>{n.message}</p>


</div>


))}



</div>

)

}
