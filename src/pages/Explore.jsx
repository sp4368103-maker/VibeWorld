import { useState,useEffect } from "react";

import { db } from "../firebase";

import {
collection,
getDocs
} from "firebase/firestore";



export default function Explore(){


const [items,setItems]=useState([]);



// LOAD EXPLORE 🌎

async function loadExplore(){


let arr=[];



const postSnap =
await getDocs(
collection(db,"posts")
);


postSnap.forEach((d)=>{

arr.push({
id:d.id,
type:"post",
...d.data()
});

});



const reelSnap =
await getDocs(
collection(db,"reels")
);


reelSnap.forEach((d)=>{

arr.push({
id:d.id,
type:"reel",
...d.data()
});

});



// NEW CONTENT FIRST

arr.sort((a,b)=>

(b.time||0)-(a.time||0)

);


setItems(arr);


}




useEffect(()=>{

loadExplore();

},[]);







return(

<div>


<h1>🌎 Explore</h1>



{items.map((i)=>(


<div

key={i.id}

style={{

border:"1px solid gray",

borderRadius:"15px",

padding:"15px",

margin:"15px"

}}

>


<h3>👤 {i.user}</h3>



{i.type==="post" &&

<p>{i.text}</p>

}



{i.type==="reel" &&

<video

src={i.video}

controls

style={{
width:"100%"
}}

/>

}



<p>🔥 {i.type}</p>



</div>


))}



</div>

)

}
