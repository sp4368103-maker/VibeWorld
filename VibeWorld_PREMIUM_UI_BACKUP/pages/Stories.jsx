import { useState,useEffect } from "react";

import { db,storage } from "../firebase";

import {
collection,
addDoc,
getDocs
} from "firebase/firestore";

import {
ref,
uploadBytes,
getDownloadURL
} from "firebase/storage";

import { useUser } from "../context/UserContext";



export default function Stories(){


const {user}=useUser();

const [file,setFile]=useState(null);

const [stories,setStories]=useState([]);



// LOAD STORIES 📖

async function loadStories(){


const snap =
await getDocs(
collection(db,"stories")
);


let arr=[];


snap.forEach((d)=>{

arr.push({
id:d.id,
...d.data()
});

});


setStories(arr);


}



useEffect(()=>{

loadStories();

},[]);




// UPLOAD STORY 🚀

async function uploadStory(){


if(!file || !user)return;


let storyRef =
ref(
storage,
"stories/"+Date.now()
);


await uploadBytes(
storyRef,file
);


let url =
await getDownloadURL(
storyRef
);



await addDoc(
collection(db,"stories"),
{

user:user.email,

image:url,

time:Date.now()

}

);


setFile(null);

loadStories();


}





return(

<div>


<h1>📖 Stories</h1>


<input

type="file"

accept="image/*"

onChange={(e)=>
setFile(e.target.files[0])
}

/>


<button onClick={uploadStory}>

➕ Add Story

</button>





{stories.map((s)=>(

<div

key={s.id}

style={{
border:"1px solid gray",
borderRadius:"15px",
margin:"10px",
padding:"10px"
}}

>


<h3>👤 {s.user}</h3>


<img

src={s.image}

style={{
width:"100%",
borderRadius:"15px"
}}

/>


</div>

))}



</div>

)

}
