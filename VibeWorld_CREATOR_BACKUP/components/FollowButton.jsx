import { useState,useEffect } from "react";

import { db } from "../firebase";
import {
doc,
setDoc,
deleteDoc,
getDoc,
collection,
addDoc
} from "firebase/firestore";

export default function FollowButton({targetUser}){


const {user}=useUser();

const [follow,setFollow]=useState(false);



// CHECK FOLLOW

async function checkFollow(){


if(!user || !targetUser)return;


const snap =
await getDoc(
doc(db,"follows",user.uid+"_"+targetUser)
);


setFollow(snap.exists());


}



useEffect(()=>{

checkFollow();

},[targetUser]);




// FOLLOW / UNFOLLOW

async function toggleFollow(){


if(!user)return;


let id=user.uid+"_"+targetUser;


if(follow){


await deleteDoc(
doc(db,"follows",id)
);


setFollow(false);


}else{


await setDoc(
doc(db,"follows",id),
{

from:user.email,

to:targetUser,

time:Date.now()

}

);
await addDoc(
collection(db,"notifications"),
{

to:targetUser,

message:user.email+" started following you 👥",

time:Date.now()

}

);

setFollow(true);


}


}





return(

<button onClick={toggleFollow}>

{follow ? "✅ Following" : "➕ Follow"}

</button>

)

}
