import { useEffect,useState } from "react";

import { db } from "../firebase";

import {
collection,
getDocs
} from "firebase/firestore";



export default function Trending(){


const [posts,setPosts]=useState([]);



// LOAD TRENDING 🔥

async function loadTrending(){


const snap =
await getDocs(
collection(db,"posts")
);


let arr=[];


snap.forEach((d)=>{


arr.push({

id:d.id,

...d.data()

});


});



// Likes ज्यादा वाले ऊपर

arr.sort((a,b)=>

(b.likes||0)-(a.likes||0)

);


setPosts(arr);


}




useEffect(()=>{


loadTrending();


},[]);







return(

<div>


<h1>🔥 Trending</h1>


{posts.map((p)=>(


<div

key={p.id}

style={{

border:"1px solid gray",

borderRadius:"15px",

padding:"15px",

margin:"15px"

}}

>


<h3>👤 {p.user}</h3>


<p>{p.text}</p>


<h3>

⭐ {p.likes} Likes

</h3>



</div>


))}



</div>

)

}
