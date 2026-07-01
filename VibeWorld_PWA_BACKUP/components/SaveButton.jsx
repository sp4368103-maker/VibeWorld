import { useState,useEffect } from "react";

import { db } from "../firebase";

import {
doc,
setDoc,
deleteDoc,
getDoc
} from "firebase/firestore";

import { useUser } from "../context/UserContext";



export default function SaveButton({postId}){


const {user}=useUser();

const [saved,setSaved]=useState(false);



// CHECK SAVE 🔖

async function checkSave(){


if(!user)return;


const snap =
await getDoc(
doc(db,"saved",user.uid+"_"+postId)
);


setSaved(snap.exists());


}



useEffect(()=>{

checkSave();

},[postId]);




// SAVE / REMOVE 🔥

async function toggleSave(){


if(!user)return;


let id=user.uid+"_"+postId;


if(saved){


await deleteDoc(
doc(db,"saved",id)
);


setSaved(false);


}else{


await setDoc(
doc(db,"saved",id),
{

user:user.email,

postId:postId,

time:Date.now()

}

);


setSaved(true);


}


}





return(

<button onClick={toggleSave}>

{saved ? "🔖 Saved" : "🔖 Save"}

</button>

)

}
