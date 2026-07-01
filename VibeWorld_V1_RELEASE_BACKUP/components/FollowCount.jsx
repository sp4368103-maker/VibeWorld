import { useEffect,useState } from "react";

import { db } from "../firebase";

import {
collection,
getDocs
} from "firebase/firestore";



export default function FollowCount({email}){


const [followers,setFollowers]=useState(0);

const [following,setFollowing]=useState(0);



// LOAD COUNTS 👥

async function loadCount(){


const snap =
await getDocs(
collection(db,"follows")
);


let followerNum=0;

let followingNum=0;


snap.forEach((d)=>{


let data=d.data();


if(data.to===email){

followerNum++;

}


if(data.from===email){

followingNum++;

}


});


setFollowers(followerNum);

setFollowing(followingNum);


}





useEffect(()=>{

loadCount();

},[email]);





return(

<div>


<p>👥 Followers: {followers}</p>

<p>➡️ Following: {following}</p>


</div>

)

}
