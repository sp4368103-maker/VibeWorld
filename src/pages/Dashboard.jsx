import { useState,useEffect } from "react";

import { db } from "../firebase";

import {
collection,
getDocs
} from "firebase/firestore";

import { useUser } from "../context/UserContext";



export default function Dashboard(){


const {user}=useUser();


const [posts,setPosts]=useState(0);

const [reels,setReels]=useState(0);

const [likes,setLikes]=useState(0);



// LOAD STATS 📊

async function loadStats(){


if(!user)return;


let postCount=0;

let reelCount=0;

let totalLikes=0;



const postSnap =
await getDocs(
collection(db,"posts")
);


postSnap.forEach((d)=>{

let data=d.data();


if(data.user===user.email){

postCount++;

totalLikes += data.likes || 0;

}

});




const reelSnap =
await getDocs(
collection(db,"reels")
);


reelSnap.forEach((d)=>{


let data=d.data();


if(data.user===user.email){

reelCount++;

totalLikes += data.likes || 0;

}

});



setPosts(postCount);

setReels(reelCount);

setLikes(totalLikes);


}




useEffect(()=>{

loadStats();

},[user]);







return(

<div>


<h1>📊 Creator Dashboard</h1>



<h2>🏠 Posts: {posts}</h2>


<h2>🎬 Reels: {reels}</h2>


<h2>⭐ Total Likes: {likes}</h2>




<div

style={{

border:"1px solid gray",

borderRadius:"15px",

padding:"15px",

margin:"15px"

}}

>


<h2>💰 Earnings</h2>


<h1>₹0</h1>


<p>

Monetization Coming Soon 🚀

</p>


</div>



</div>

)

}
