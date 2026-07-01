import { useState, useEffect } from "react";

import { auth, db, storage } from "./firebase";

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
onAuthStateChanged
} from "firebase/auth";

import {
collection,
addDoc,
getDocs,
updateDoc,
deleteDoc,
doc
} from "firebase/firestore";

import {
ref,
uploadBytes,
getDownloadURL
} from "firebase/storage";


function App(){

const [user,setUser]=useState(null);
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const [page,setPage]=useState("login");

const [text,setText]=useState("");
const [file,setFile]=useState(null);

const [posts,setPosts]=useState([]);
const [reels,setReels]=useState([]);

const [profile,setProfile]=useState("");
const [username,setUsername]=useState("User");

const [comment,setComment]=useState("");


// LOGIN CHECK 🔐

useEffect(()=>{

const unsub =
onAuthStateChanged(auth,(u)=>{

setUser(u);

if(u){
setPage("home");
}

});

return ()=>unsub();

},[]);
// SIGNUP ✅

async function signup(){

try{

await createUserWithEmailAndPassword(
auth,
email,
password
);

alert("Account created ✅");

}
catch(error){

alert(error.message);

}

}


// LOGIN ✅

async function login(){

try{

await signInWithEmailAndPassword(
auth,
email,
password
);

alert("Login success ✅");
setPage("home");

}
catch(error){

alert(error.message);

}

}


// CREATE POST 📸

async function createPost(){

let image="";

if(file){

let imgRef = ref(
storage,
"posts/"+Date.now()
);

await uploadBytes(
imgRef,
file
);

image =
await getDownloadURL(imgRef);

}

await addDoc(
collection(db,"posts"),
{

user:username,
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

}
// LOAD POSTS 📥

async function loadPosts(){

let snap =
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


// LIKE POST ⭐

async function likePost(id){

let p =
posts.find(x=>x.id===id);

await updateDoc(
doc(db,"posts",id),
{

likes:(p.likes||0)+1

}
);

loadPosts();

}


// DELETE POST 🗑

async function deletePost(id){

await deleteDoc(
doc(db,"posts",id)
);

loadPosts();

}


// COMMENT 💬

function addComment(){

if(!comment)return;

alert("💬 "+comment);

setComment("");

}
// REELS UPLOAD 🎬

async function uploadReel(){

if(!file){
alert("Select video");
return;
}

let reelRef =
ref(
storage,
"reels/"+Date.now()
);

await uploadBytes(
reelRef,
file
);

let url =
await getDownloadURL(
reelRef
);

await addDoc(
collection(db,"reels"),
{

user:username,
video:url,
likes:0,
views:0

}
);

setFile(null);

loadReels();

}


// LOAD REELS 🎬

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


// LIKE REEL ⭐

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


// SHARE ↗️

function shareApp(){

alert("Shared ↗️");

}
// LOGIN SCREEN 🔐

if(!user){

return(

<div style={{
background:"#111",
color:"white",
height:"100vh",
textAlign:"center",
padding:"30px"
}}>

<h1>🌍 VibeWorld</h1>

<h2>Login / Signup</h2>


<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>


<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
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


// MAIN APP 📱

return(

<div style={{
background:"#111",
color:"white",
minHeight:"100vh",
textAlign:"center",
paddingBottom:"80px"
}}>

<h1>🌍 VibeWorld</h1>


<button onClick={()=>setPage("home")}>
🏠 Home
</button>

<button onClick={()=>setPage("reels")}>
🎬 Reels
</button>

<button onClick={()=>setPage("profile")}>
👤 Profile
</button>
{/* HOME FEED 🏠 */}

{page==="home" && (

<div>

<h2>🏠 Home</h2>


<input
placeholder="Write post..."
value={text}
onChange={(e)=>setText(e.target.value)}
/>

<br/><br/>


<input
type="file"
onChange={(e)=>setFile(e.target.files[0])}
/>

<br/><br/>


<button onClick={createPost}>
➕ Upload Post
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

<h3>👤 {p.user}</h3>

<p>{p.text}</p>


{p.image &&

<img
src={p.image}
style={{
width:"90%",
borderRadius:"15px"
}}
/>

}


<button onClick={()=>likePost(p.id)}>

{p.likes>0 ? "⭐":"☆"}

<br/>

Like

</button>


<br/>


<input
placeholder="Comment..."
value={comment}
onChange={(e)=>setComment(e.target.value)}
/>


<button onClick={addComment}>
💬 Comment
</button>


<br/>


<button onClick={()=>deletePost(p.id)}>
🗑 Delete
</button>


</div>

))}


</div>

)}
{/* REELS PAGE 🎬 */}

{page==="reels" && (

<div>

<h2>🎬 Reels</h2>


<input
type="file"
accept="video/*"
onChange={(e)=>setFile(e.target.files[0])}
/>

<br/><br/>


<button onClick={uploadReel}>
Upload Reel 🚀
</button>


{reels.map((r)=>(

<div
key={r.id}
style={{
border:"1px solid gray",
borderRadius:"15px",
margin:"15px",
padding:"15px"
}}
>


<video
src={r.video}
controls
style={{
width:"90%",
borderRadius:"15px"
}}
/>


<h3>👤 {r.user}</h3>


<button onClick={()=>likeReel(r.id)}>

{r.likes>0 ? "⭐":"☆"}

<br/>

Like

</button>


<button onClick={shareApp}>

↗️

<br/>

Share

</button>


</div>

))}


</div>

)}







{/* PROFILE 👤 */}

{page==="profile" && (

<div>

<h2>👤 Profile</h2>


<input
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>


<h3>
👤 {username}
</h3>


<button onClick={()=>alert("Profile saved ✅")}>
Save Profile
</button>


</div>

)}
{/* EXTRA FEATURES */}

{page==="chat" && (

<div>

<h2>💬 Chat</h2>

<p>Messages coming here 🚀</p>

</div>

)}


{page==="notify" && (

<div>

<h2>🔔 Notifications</h2>

<p>No new notification</p>

</div>

)}


{page==="earning" && (

<div>

<h2>💰 Creator Earning</h2>

<p>AdMob Ready 🚀</p>

</div>

)}


{page==="settings" && (

<div>

<h2>⚙️ Settings</h2>

<p>Account Settings</p>

</div>

)}




{/* BOTTOM MENU 📱 */}

<div style={{
position:"fixed",
bottom:"0",
left:"0",
right:"0",
background:"#000",
display:"flex",
justifyContent:"space-around",
padding:"10px"
}}>


<button onClick={()=>setPage("home")}>
🏠<br/>Home
</button>


<button onClick={()=>setPage("reels")}>
🎬<br/>Reels
</button>


<button onClick={()=>setPage("chat")}>
💬<br/>Chat
</button>


<button onClick={()=>setPage("profile")}>
👤<br/>Profile
</button>


</div>


<br/><br/>


<button onClick={()=>setPage("notify")}>
🔔 Notification
</button>


<button onClick={()=>setPage("earning")}>
💰 Earning
</button>


<button onClick={()=>setPage("settings")}>
⚙️ Settings
</button>


</div>

)

}


export default App;
