import { useState,useEffect } from "react";
import { useUser } from "../context/UserContext";
import Comments from "../components/Comments";
import SaveButton from "../components/SaveButton";
import ViewCounter from "../components/ViewCounter";

import { db } from "../firebase";

import {
collection,
addDoc,
getDocs,
updateDoc,
doc
} from "firebase/firestore";



export default function Home(){
const {user}=useUser();


const [text,setText]=useState("");

const [posts,setPosts]=useState([]);



// LOAD POSTS 🔥

async function loadPosts(){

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


setPosts(arr);

}



useEffect(()=>{

loadPosts();

},[]);




// UPLOAD POST 📤

async function uploadPost(){


if(!text)return;


await addDoc(
collection(db,"posts"),
{

user:user.email,
text:text,
likes:0,
time:Date.now()

}

);


setText("");

loadPosts();


}




async function likePost(id,likes,owner){

await updateDoc(
doc(db,"posts",id),
{

likes:likes+1

}

);


await addDoc(
collection(db,"notifications"),
{

to:owner,

message:user.email+" liked your post ⭐",

time:Date.now()

}

);


loadPosts();

}



return(

<div>


<h1>🏠 Home</h1>


<input

placeholder="Write post..."

value={text}

onChange={(e)=>
setText(e.target.value)
}

/>


<br/><br/>


<button onClick={uploadPost}>

📤 Upload

</button>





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
<FollowButton targetUser={p.user}/>


<p>{p.text}</p>



<button onClick={()=>
likePost(p.id,p.likes,p.user)
}>

⭐ {p.likes}

</button>


<Comments postId={p.id}/>
<SaveButton postId={p.id}/>
<ViewCounter id={p.id}/>


<button>

↗️ Share

</button>



</div>


))}



</div>

)

}
