import { useState,useEffect } from "react";

import { db } from "../firebase";

import {
collection,
getDocs
} from "firebase/firestore";



export default function Search(){


const [search,setSearch]=useState("");

const [results,setResults]=useState([]);

const [allData,setAllData]=useState([]);



// LOAD DATA 🔎

async function loadData(){


let arr=[];


// POSTS

const posts =
await getDocs(
collection(db,"posts")
);


posts.forEach((d)=>{

arr.push({
id:d.id,
type:"Post",
...d.data()
});

});



// REELS

const reels =
await getDocs(
collection(db,"reels")
);


reels.forEach((d)=>{

arr.push({
id:d.id,
type:"Reel",
...d.data()
});

});


setAllData(arr);

}




useEffect(()=>{

loadData();

},[]);




// SEARCH

function searchNow(value){


setSearch(value);


let filter =
allData.filter((x)=>{


return (

(x.user || "")
.toLowerCase()
.includes(value.toLowerCase())

||

(x.text || "")
.toLowerCase()
.includes(value.toLowerCase())

);


});


setResults(filter);


}







return(

<div>


<h1>🔎 Search</h1>


<input

placeholder="Search VibeWorld..."

value={search}

onChange={(e)=>
searchNow(e.target.value)
}

style={{
width:"80%",
padding:"10px"
}}

/>





{results.map((r)=>(


<div

key={r.id}

style={{

border:"1px solid gray",

borderRadius:"15px",

padding:"15px",

margin:"15px"

}}

>


<h3>
{r.type} 🔥
</h3>


<p>👤 {r.user}</p>


<p>{r.text}</p>



{r.video &&

<video

src={r.video}

controls

style={{
width:"100%"
}}

/>

}


</div>


))}



</div>

)

}
