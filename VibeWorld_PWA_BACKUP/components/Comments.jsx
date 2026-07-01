import { useState,useEffect } from "react";

import { db } from "../firebase";

import {
collection,
addDoc,
getDocs
} from "firebase/firestore";

import { useUser } from "../context/UserContext";



export default function Comments({postId}){


const {user}=useUser();

const [text,setText]=useState("");

const [comments,setComments]=useState([]);



// LOAD COMMENTS 💬

async function loadComments(){


const snap =
await getDocs(
collection(db,"comments")
);


let arr=[];


snap.forEach((d)=>{

let data=d.data();

if(data.postId===postId){

arr.push({
id:d.id,
...data
});

}

});


setComments(arr);


}



useEffect(()=>{

loadComments();

},[]);




// ADD COMMENT 🚀

async function addComment(){


if(!text || !user)return;


await addDoc(
collection(db,"comments"),
{

postId:postId,

user:user.email,

text:text,

time:Date.now()

}

);


setText("");

loadComments();


}






return(

<div>


{comments.map((c)=>(

<p key={c.id}>

👤 {c.user}: {c.text}

</p>

))}



<input

placeholder="Write comment..."

value={text}

onChange={(e)=>
setText(e.target.value)
}

/>


<button onClick={addComment}>

💬

</button>


</div>

)

}
