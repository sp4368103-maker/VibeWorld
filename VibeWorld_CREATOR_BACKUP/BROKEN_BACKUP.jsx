import React,{useState,useEffect} from "react";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc,
updateDoc
} from "firebase/firestore";

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
onAuthStateChanged
} from "firebase/auth";

import {
ref,
uploadBytes,
getDownloadURL
} from "firebase/storage";

import {db,auth,storage} from "./firebase";

import "./App.css";


function App(){

const [user,setUser]=useState(null);

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const [page,setPage]=useState("home");


const [username,setUsername]=useState("Satish");
const [bio,setBio]=useState("Welcome to VibeWorld 🌍");
const [profile,setProfile]=useState("");

const [text,setText]=useState("");
const [file,setFile]=useState(null);

const [posts,setPosts]=useState([]);
const [reels,setReels]=useState([]);

const [comments,setComments]=useState({});
const [comment,setComment]=useState("");

const [likes,setLikes]=useState({});
const [saved,setSaved]=useState({});

const [followers,setFollowers]=useState(0);

const [messages,setMessages]=useState([]);
const [msg,setMsg]=useState("");

const [notify,setNotify]=useState([]);

const [earning,setEarning]=useState(0);

const [views,setViews]=useState({});
// =======================
// LOGIN SYSTEM
// =======================

useEffect(()=>{

const unsub = onAuthStateChanged(auth,(u)=>{
setUser(u);
});

return ()=>unsub();

},[]);



async function signup(){

await createUserWithEmailAndPassword(
auth,
email,
password
);

alert("Account Created ✅");

}



async function login(){

await signInWithEmailAndPassword(
auth,
email,
password
);

alert("Login Success ✅");

}



async function logout(){

await signOut(auth);

}







// =======================
// LOAD POSTS
// =======================

async function loadPosts(){

let snap = await getDocs(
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









// =======================
// CREATE POST
// =======================

async function createPost(){

let image="";


if(file){

let fileRef = ref(
storage,
"posts/"+Date.now()
);

await uploadBytes(
fileRef,
file
);

image = await getDownloadURL(
fileRef
);

}



await addDoc(
collection(db,"posts"),
{

name:username,

text:text,

image:image,

likes:0,

views:0,

time:Date.now()

}

);


setText("");
setFile(null);

loadPosts();


setNotify([
"🚀 New post uploaded",
...notify
]);

}
// =======================
// LIKE SYSTEM ⭐
// =======================

async function likePost(id){

let p = posts.find(x=>x.id===id);

await updateDoc(
doc(db,"posts",id),
{
likes:(p.likes || 0)+1
}
);

loadPosts();

setNotify([
"⭐ You liked a post",
...notify
]);

}



// =======================
// COMMENT SYSTEM 💬
// =======================

async function addComment(id,msg){

if(!msg)return;

await addDoc(
collection(db,"posts",id,"comments"),
{

user:username,
text:msg,
time:Date.now()

}

);

setNotify([
"💬 New comment added",
...notify
]);

alert("Comment Added");

}



// =======================
// DELETE POST 🗑
// =======================

async function deletePost(id){

await deleteDoc(
doc(db,"posts",id)
);

loadPosts();

}



// =======================
// EDIT POST ✏️
// =======================

async function editPost(id,newText){

await updateDoc(
doc(db,"posts",id),
{
text:newText
}
);

loadPosts();

}



// =======================
// SAVE POST 💾
// =======================

function savePost(id){

localStorage.setItem(
"saved_"+id,
id
);

alert("Post Saved 💾");

}



// =======================
// SHARE POST ↗️
// =======================

function sharePost(){

if(navigator.share){

navigator.share({

title:"VibeWorld 🌍",
text:"Check this post"

});

}
else{

alert("Share ready ↗️");

}

}
// =======================
// REELS SYSTEM 🎬
// =======================


async function uploadReel(){

if(!file){
alert("Select reel video");
return;
}


let reelRef = ref(
storage,
"reels/"+Date.now()
);


await uploadBytes(
reelRef,file);


let url =
await getDownloadURL(reelRef);



await addDoc(
collection(db,"reels"),
{

user:username,

video:url,

likes:0,

views:0,

time:Date.now()

}

);


alert("Reel Uploaded 🎬");


loadReels();

}





// =======================
// LOAD REELS
// =======================


async function loadReels(){


let snap =
await getDocs(
collection(db,"reels")
);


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






// =======================
// REEL LIKE ⭐
// =======================


async function likeReel(id){


let r =
reels.find(x=>x.id===id);


await updateDoc(
doc(db,"reels",id),
{

likes:(r.likes||0)+1

}

);


loadReels();


}






// =======================
// REEL VIEWS 👁
// =======================


async function addView(id,count){


await updateDoc(
doc(db,"reels",id),
{

views:(count||0)+1

}

);


}





// =======================
// REEL SHARE ↗️
// =======================


function shareReel(){


if(navigator.share){

navigator.share({

title:"VibeWorld Reel 🎬"

});

}else{

alert("Share Reel ↗️");

}


}
// =======================
// PROFILE SYSTEM 👤
// =======================


async function uploadProfile(){

if(!file){
alert("Select Profile Photo");
return;
}


let profileRef = ref(
storage,
"profile/"+user.uid
);


await uploadBytes(
profileRef,
file
);


let url =
await getDownloadURL(
profileRef
);


setProfile(url);


await addDoc(
collection(db,"profiles"),
{

uid:user.uid,

name:username,

bio:bio,

photo:url,

followers:followers

}

);


alert("Profile Saved 👤");

}







// =======================
// FOLLOW SYSTEM 👥
// =======================


function followUser(){


setFollowers(
followers+1
);


setNotify([

"👥 New follower",

...notify

]);


}








// =======================
// CHAT SYSTEM 💬
// =======================


function sendMessage(){


if(!msg)return;


setMessages([

...messages,

{

text:msg,

time:new Date().toLocaleTimeString()

}

]);


setMsg("");


}








// =======================
// SEARCH SYSTEM 🔍
// =======================


function searchUser(){


return posts.filter(

p=>

p.name

.toLowerCase()

.includes(

username.toLowerCase()

)

);


}








// =======================
// EARNING SYSTEM 💰
// =======================


function addEarning(){


setEarning(

earning+10

);


alert(

"Ad earning added 💰"

);


}
// =======================
// LOGIN SCREEN 🔐
// =======================


if(!user){

return(

<div style={{

background:"#0d0f17",

color:"white",

height:"100vh",

textAlign:"center",

padding:"30px"

}}>


<h1>
🌍 VibeWorld
</h1>


<h2>
Login / Signup
</h2>


<input

placeholder="Email"

value={email}

onChange={(e)=>

setEmail(e.target.value)

}

/>


<br/><br/>


<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>

setPassword(e.target.value)

}

/>


<br/><br/>


<button onClick={login}>
🔑 Login
</button>


<button onClick={signup}>
📝 Signup
</button>


</div>

)

}








// =======================
// MAIN APP DESIGN 📱
// =======================


return(

<div style={{

background:"#0d0f17",

color:"white",

minHeight:"100vh",

textAlign:"center",

paddingBottom:"80px"

}}>


<h1>
🌍 VibeWorld
</h1>
{/* =======================
 HOME FEED 🏠
======================= */}


{page==="home" && (

<div>


<input

placeholder="Write post..."

value={text}

onChange={(e)=>
setText(e.target.value)
}

/>


<br/><br/>


<input

type="file"

onChange={(e)=>
setFile(e.target.files[0])
}

/>


<br/><br/>


<button onClick={createPost}>
➕ Post
</button>





{posts.map((p)=>(

<div

key={p.id}

style={{

border:"1px solid gray",

borderRadius:"15px",

margin:"15px",

padding:"15px"

}}

>


<h3>
👤 {p.name}
</h3>


<p>
{p.text}
</p>


{p.image &&

<img

src={p.image}

style={{

width:"95%",

borderRadius:"15px"

}}

/>

}



<p>
👁 {p.views} Views
</p>




<button onClick={()=>
likePost(p.id)
}>

{p.likes>0 ? "⭐" : "☆"}

<br/>

Like

</button>




<button onClick={()=>
addComment(p.id,comment)
}>

💬

<br/>

Comment

</button>



<input

placeholder="comment..."

value={comment}

onChange={(e)=>
setComment(e.target.value)
}

/>



<button onClick={sharePost}>

↗️

<br/>

Share

</button>




<button onClick={()=>
savePost(p.id)
}>

💾

<br/>

Save

</button>




<button onClick={()=>
deletePost(p.id)
}>

🗑

<br/>

Delete

</button>




</div>

))

}


</div>

{/* =======================
 REELS PAGE 🎬
======================= */}


{page==="reels" && (

<div>


<h2>
🎬 Reels
</h2>


<input

type="file"

accept="video/*"

onChange={(e)=>
setFile(e.target.files[0])
}

/>


<br/>


<button onClick={uploadReel}>
Upload Reel 🚀
</button>





{reels.map((r)=>(

<div

key={r.id}

style={{

height:"550px",

position:"relative",

margin:"15px",

borderRadius:"20px",

overflow:"hidden",

border:"1px solid gray"

}}

>


<video

src={r.video}

controls

onPlay={()=>
addView(r.id,r.views)
}

style={{

width:"100%",

height:"450px",

objectFit:"cover"

}}

/>




<h3>
👤 {r.user}
</h3>





<div

style={{

position:"absolute",

right:"10px",

top:"160px",

display:"grid",

gap:"15px"

}}

>


<button onClick={()=>
likeReel(r.id)
}>

{r.likes>0 ? "⭐":"☆"}

<br/>

Like

</button>




<button>

💬

<br/>

Comment

</button>





<button onClick={shareReel}>

↗️

<br/>

Share

</button>





<button>

👁

<br/>

{r.views}

</button>




</div>


</div>

))

}


</div>

)}
{/* =======================
 PROFILE PAGE 👤
======================= */}


{page==="profile" && (

<div>


<h2>👤 My Profile</h2>


<input

type="file"

onChange={(e)=>
setFile(e.target.files[0])
}

/>


<br/><br/>


<button onClick={uploadProfile}>
Save Profile 📸
</button>



{profile &&

<img

src={profile}

style={{

width:"120px",

height:"120px",

borderRadius:"50%"

}}

/>

}



<h2>
{username} ✔️
</h2>



<input

value={bio}

onChange={(e)=>
setBio(e.target.value)
}

/>


<p>
{bio}
</p>



<h3>
👥 Followers {followers}
</h3>


<button onClick={followUser}>
➕ Follow
</button>



</div>

)}








{/* =======================
 CHAT PAGE 💬
======================= */}


{page==="chat" && (

<div>


<h2>💬 Chat</h2>


<input

placeholder="Message..."

value={msg}

onChange={(e)=>
setMsg(e.target.value)
}

/>


<button onClick={sendMessage}>
Send 🚀
</button>



{messages.map((m,i)=>(

<p key={i}>

💬 {m.text}

<br/>

<small>
{m.time}
</small>

</p>

))

}


</div>

)}








{/* =======================
 NOTIFICATIONS 🔔
======================= */}


{page==="notify" && (

<div>


<h2>🔔 Notifications</h2>


{notify.map((n,i)=>(

<p key={i}>
{n}
</p>

))

}


</div>

)}









{/* =======================
 PREMIUM 👑
======================= */}


{page==="premium" && (

<div>


<h2>
👑 VibeWorld Premium
</h2>


<p>✔ Blue Tick</p>

<p>✔ Creator Boost</p>

<p>✔ Extra Features</p>


<button>
Activate Premium ⭐
</button>


</div>

)}








{/* =======================
 EARNING 💰
======================= */}


{page==="earning" && (

<div>


<h2>
💰 Creator Earning
</h2>


<h1>
₹ {earning}
</h1>


<button onClick={addEarning}>
Watch Ads 💰
</button>


<p>
AdMob Ready 📢
</p>


</div>

)}
