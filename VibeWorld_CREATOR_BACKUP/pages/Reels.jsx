import { useState,useEffect } from "react";

import { db,storage } from "../firebase";

import {
collection,
addDoc,
getDocs,
updateDoc,
doc
} from "firebase/firestore";

import {
ref,
uploadBytes,
getDownloadURL
} from "firebase/storage";

import { useUser } from "../context/UserContext";
import Comments from "../components/Comments";
import SaveButton from "../components/SaveButton";
import ViewCounter from "../components/ViewCounter";


export default function Reels(){

const {user}=useUser();

const [file,setFile]=useState(null);
const [reels,setReels]=useState([]);


async function loadReels(){

const snap =
await getDocs(collection(db,"reels"));

let arr=[];

snap.forEach((d)=>{
arr.push({
id:d.id,
...d.data()
});
});

setReels(arr);

}


useEffect(()=>{
loadReels();
},[]);



async function uploadReel(){

if(!file || !user)return;

let videoRef =
ref(storage,"reels/"+Date.now());

await uploadBytes(videoRef,file);

let url =
await getDownloadURL(videoRef);


await addDoc(
collection(db,"reels"),
{
user:user.email,
video:url,
likes:0,
time:Date.now()
}
);


setFile(null);
loadReels();

}



async function likeReel(id,likes){

await updateDoc(
doc(db,"reels",id),
{
likes:likes+1
}
);

loadReels();

}



return(

<div>


<h2>🎬 Reels</h2>


<input
type="file"
accept="video/*"
onChange={(e)=>setFile(e.target.files[0])}
/>


<button onClick={uploadReel}>
Upload 🚀
</button>



{reels.map((r)=>(

<div

key={r.id}

style={{
height:"600px",
position:"relative",
margin:"15px",
borderRadius:"20px",
overflow:"hidden",
background:"black"
}}

>


<video

src={r.video}

controls

style={{
width:"100%",
height:"100%",
objectFit:"cover"
}}

/>



<div

style={{
position:"absolute",
right:"10px",
bottom:"80px",
display:"grid",
gap:"15px"
}}

>


<button onClick={()=>likeReel(r.id,r.likes)}>
⭐ {r.likes}
</button>


<Comments postId={r.id}/>


<SaveButton postId={r.id}/>


↗️ Share


</div>




<div

style={{
position:"absolute",
left:"10px",
bottom:"20px"
}}

>

<h3>👤 {r.user}</h3>

<ViewCounter id={r.id}/>

</div>


</div>

))}


</div>

)

}
