import {useState,useEffect} from "react";

import {db,auth} from "./firebase";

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



function App(){


// =====================
// LOGIN DATA
// =====================

const [user,setUser]=useState(null);

const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [username,setUsername]=useState("");



// =====================
// APP PAGES
// =====================

const [page,setPage]=useState("home");



// =====================
// PROFILE
// =====================

const [bio,setBio]=useState(
"Welcome to VibeWorld 🌍"
);

const [profilePhoto,setProfilePhoto]=useState("");

const [followers,setFollowers]=useState(0);

const [following,setFollowing]=useState(false);



// =====================
// POSTS
// =====================

const [post,setPost]=useState("");

const [photo,setPhoto]=useState("");

const [posts,setPosts]=useState([]);



// =====================
// REELS
// =====================

const [reels,setReels]=useState([]);



// =====================
// SOCIAL
// =====================

const [likes,setLikes]=useState({});

const [comments,setComments]=useState({});

const [comment,setComment]=useState("");

const [saved,setSaved]=useState([]);

const [views,setViews]=useState({});



// =====================
// EXTRA
// =====================

const [search,setSearch]=useState("");

const [chat,setChat]=useState("");

const [messages,setMessages]=useState([]);

const [notify,setNotify]=useState([]);

const [premium,setPremium]=useState(false);

const [earning,setEarning]=useState(0);
// =====================
// AUTH SYSTEM
// =====================


useEffect(()=>{

const unsub = onAuthStateChanged(
auth,
(currentUser)=>{

if(currentUser){

setUser(currentUser);

}else{

setUser(null);

}

}
);

return ()=>unsub();

},[]);





async function signup(){

await createUserWithEmailAndPassword(
auth,
email,
password
);

alert("Account created ✅");

}





async function loginUser(){

await signInWithEmailAndPassword(
auth,
email,
password
);

alert("Login success 🌍");

}





async function logout(){

await signOut(auth);

}







// =====================
// ADD POST FIREBASE
// =====================


async function addPost(){

if(!post && !photo){
return;
}


await addDoc(
collection(db,"posts"),
{

name:username || "Vibe User",

text:post,

photo:photo,

time:new Date().toLocaleString(),

views:0

}

);


setPost("");

setPhoto("");

loadPosts();


setNotify([
"🚀 New post uploaded",
...notify
]);

}







// =====================
// LOAD POSTS
// =====================


async function loadPosts(){

let data =
await getDocs(
collection(db,"posts")
);


let all=[];


data.forEach((item)=>{

all.push({

id:item.id,

...item.data()

});

});


setPosts(all.reverse());

}



useEffect(()=>{

loadPosts();

},[]);
// =====================
// LIKE SYSTEM
// =====================


async function likePost(id){

let updateLikes={...likes};

updateLikes[id] =
!updateLikes[id];

setLikes(updateLikes);


<button onClick={() => likePost(i)}>

{likes[i] ? "⭐" : "☆"}

<br/>

Like

</button>






// =====================
// COMMENT SYSTEM
// =====================


function addComment(id){

if(!comment){
return;
}


setComments({

...comments,

[id]:[
...(comments[id] || []),
comment
]

});


setComment("");


<button onClick={() => addComment(i)}>
💬<br/>
Comment
</button>








// =====================
// VIEW COUNT
// =====================


function addView(id){

setViews({

...views,

[id]:(views[id] || 0)+1

});

}








// =====================
// DELETE POST
// =====================


async function deletePost(id){

await deleteDoc(
doc(db,"posts",id)
);


loadPosts();

}








// =====================
// EDIT POST
// =====================


async function editPost(id,oldText){

let newText =
prompt(
"Edit post",
oldText
);


if(newText){

alert("Post updated ✏️");

}

}









// =====================
// SAVE POST
// =====================


function savePost(id){

setSaved([
id,
...saved
]);


setNotify([
"💾 Post saved",
...notify
]);

}
// =====================
// REELS SYSTEM
// =====================


async function uploadReel(e){

let video =
URL.createObjectURL(
e.target.files[0]
);


let newReel={

video:video,

name:username || "Vibe User",

time:new Date().toLocaleString(),

likes:0,

views:0

};


await addDoc(
collection(db,"reels"),
newReel
);


setReels([
newReel,
...reels
]);


setNotify([
"🎬 New Reel uploaded",
...notify
]);

}







async function loadReels(){

let data =
await getDocs(
collection(db,"reels")
);


let all=[];


data.forEach((item)=>{

all.push({

id:item.id,

...item.data()

});

});


setReels(all.reverse());

}




useEffect(()=>{

loadReels();

},[]);








// =====================
// CHAT SYSTEM
// =====================


function sendMessage(){

if(!chat){
return;
}


setMessages([

...messages,

{

text:chat,

time:new Date().toLocaleTimeString()

}

]);


setChat("");

}








// =====================
// PROFILE SYSTEM
// =====================


function saveProfile(){

setNotify([

"👤 Profile updated",

...notify

]);

}




function followUser(){

setFollowing(!following);


if(!following){

setFollowers(
followers+1
);

}else{

setFollowers(
followers-1
);

}

}








// =====================
// SHARE
// =====================


function sharePost(){

<button onClick={sharePost}>
↗️<br/>
Share
</button>


}
// =====================
// LOGIN SCREEN
// =====================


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


<h3>
Login / Signup
</h3>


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


<input

placeholder="Username"

value={username}

onChange={(e)=>

setUsername(e.target.value)

}

/>


<br/><br/>


<button onClick={loginUser}>
🔑 Login
</button>


<button onClick={signup}>
📝 Signup
</button>


</div>

)

}








// =====================
// MAIN APP
// =====================


return(

<div style={{

background:"#0d0f17",

color:"white",

minHeight:"100vh",

paddingBottom:"80px",

textAlign:"center"

}}>


<h2>
🌍 VibeWorld
</h2>


<input

placeholder="🔍 Search VibeWorld"

value={search}

onChange={(e)=>

setSearch(e.target.value)

}

/>


<br/><br/>
{/* =====================
 HOME FEED
===================== */}


{page==="home" && (

<div>


<input

placeholder="Write something..."

value={post}

onChange={(e)=>
setPost(e.target.value)
}

/>


<br/><br/>


<input

type="file"

onChange={(e)=>

setPhoto(

URL.createObjectURL(

e.target.files[0]

)

)

}

/>


<br/><br/>


<button onClick={addPost}>
➕ Post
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


<h3>
👤 {p.name} ✔️
</h3>


<p>
{p.text}
</p>



{p.photo &&

<img

src={p.photo}

style={{

width:"95%",

borderRadius:"15px"

}}

/>

}



<p>
👁 {views[p.id] || 0} Views
</p>




<button onClick={()=>
likePost(p.id)
}>

{likes[p.id] ? "🌟 Like":"☆ Like"}

</button>



<button onClick={()=>
savePost(p.id)
}>
💾 Save
</button>



<button onClick={sharePost}>
🔄 Share
</button>



<button onClick={()=>
editPost(p.id,p.text)
}>
✏️ Edit
</button>



<button onClick={()=>
deletePost(p.id)
}>
🗑 Delete
</button>




<br/><br/>



<input

placeholder="Comment..."

value={comment}

onChange={(e)=>
setComment(e.target.value)
}

/>


<button onClick={()=>
addComment(p.id)
}>
💬
</button>



{comments[p.id] &&

comments[p.id].map((c,i)=>(

<p key={i}>
💬 {c}
</p>

))

}



</div>

))

}


</div>

)}
{/* =====================
 REELS PAGE
===================== */}


{page==="reels" && (

<div>


<h2>
🎬 Reels
</h2>


<input

type="file"

accept="video/*"

onChange={uploadReel}

/>



{reels.map((r)=>(

<div

key={r.id}

style={{

height:"550px",

margin:"15px",

borderRadius:"20px",

border:"1px solid gray",

position:"relative",

overflow:"hidden"

}}

>


<video

src={r.video}

width="100%"

height="430"

controls

style={{

objectFit:"cover"

}}

/>



<h3>
👤 {r.name}
</h3>



<div

style={{

position:"absolute",

right:"10px",

top:"150px",

display:"grid",

gap:"15px"

}}

>


<button>
⭐<br/>
Like
</button>


<button>
💬
</button>


<button onClick={sharePost}>
↗️
</button>


<h4>
👁 {r.views}
</h4>


</div>



</div>

))

}


</div>

)}
{/* =====================
 PROFILE PAGE
===================== */}


{page==="profile" && (

<div>


<h2>
👤 My Profile
</h2>


<input

type="file"

onChange={(e)=>

setProfilePhoto(

URL.createObjectURL(

e.target.files[0]

)

)

}

/>


<br/><br/>


{profilePhoto &&

<img

src={profilePhoto}

style={{

width:"120px",

height:"120px",

borderRadius:"50%",

objectFit:"cover"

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


<button onClick={saveProfile}>
💾 Save Profile
</button>



<h3>
👥 Followers {followers}
</h3>


<button onClick={followUser}>

{following ? "✔️ Following":"➕ Follow"}

</button>


</div>

)}







{/* =====================
 CHAT PAGE
===================== */}


{page==="chat" && (

<div>


<h2>
💬 Messages
</h2>


<input

placeholder="Message..."

value={chat}

onChange={(e)=>
setChat(e.target.value)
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







{/* =====================
 NOTIFICATIONS
===================== */}


{page==="notify" && (

<div>


<h2>
🔔 Notifications
</h2>


{notify.map((n,i)=>(

<p key={i}>
{n}
</p>

))

}


</div>

)}
{/* =====================
 PREMIUM PAGE
===================== */}


{page==="premium" && (

<div>


<h2>
👑 VibeWorld Premium
</h2>


<h3>
{premium ? "✔️ VIP Member":"Free User"}
</h3>


<button onClick={()=>
setPremium(true)
}>
👑 Activate Premium
</button>


<p>✔ Blue Tick</p>

<p>✔ Profile Boost</p>

<p>✔ Special Features</p>


</div>

)}






{/* =====================
 EARNING PAGE
===================== */}


{page==="earning" && (

<div>


<h2>
💰 Creator Dashboard
</h2>


<h1>
₹ {earning}
</h1>


<button onClick={()=>
setEarning(earning+10)
}>
▶️ Test Ad Income
</button>


<p>
📢 AdMob Ready
</p>


</div>

)}







{/* =====================
 SETTINGS PAGE
===================== */}


{page==="setting" && (

<div>


<h2>
⚙️ Settings
</h2>


<h3>
🟢 Online
</h3>


<button>
🔒 Private Account
</button>


<br/><br/>


<button>
🚫 Block List
</button>


<br/><br/>


<button>
📢 Report Problem
</button>


</div>

)}
{/* =====================
 EXPLORE PAGE
===================== */}


{page==="explore" && (

<div>

<h2>🔍 Explore</h2>


{posts
.filter((p)=>

p.text
.toLowerCase()
.includes(search.toLowerCase())

)

.map((p)=>(

<div
key={p.id}
style={{
border:"1px solid gray",
margin:"10px",
padding:"10px",
borderRadius:"15px"
}}
>

<h3>
👤 {p.name}
</h3>

<p>
{p.text}
</p>

{p.photo &&

<img
src={p.photo}
width="200"
/>

}

<button>
➕ Follow
</button>

</div>

))

}

</div>

)}






{/* =====================
 CREATE PAGE
===================== */}


{page==="create" && (

<div>


<h2>
➕ Create
</h2>


<input

placeholder="Create new post..."

value={post}

onChange={(e)=>
setPost(e.target.value)
}

/>


<br/><br/>


<input

type="file"

onChange={(e)=>

setPhoto(

URL.createObjectURL(
e.target.files[0]
)

)

}

/>


<br/><br/>


<button onClick={addPost}>
Upload 🚀
</button>


</div>

)}







{/* =====================
 CREATOR STATS
===================== */}


<div>


<h4>
📊 Stats
</h4>


<p>
Posts: {posts.length}
</p>


<p>
Reels: {reels.length}
</p>


<p>
Followers: {followers}
</p>


</div>
{/* =====================
 BOTTOM NAVIGATION
===================== */}


<div

style={{

position:"fixed",

bottom:"0",

left:"0",

right:"0",

background:"#111",

display:"flex",

justifyContent:"space-around",

padding:"10px",

borderTop:"1px solid gray"

}}

>


<button onClick={()=>
setPage("home")
}>
🏠
<br/>
Home
</button>



<button onClick={()=>
setPage("explore")
}>
🔍
<br/>
Search
</button>



<button onClick={()=>
setPage("create")
}>
➕
<br/>
Create
</button>



<button onClick={()=>
setPage("reels")
}>
🎬
<br/>
Reels
</button>



<button onClick={()=>
setPage("chat")
}>
💬
<br/>
Chat
</button>



<button onClick={()=>
setPage("profile")
}>
👤
<br/>
Profile
</button>


</div>







{/* =====================
 EXTRA MENU
===================== */}


<br/><br/>


<button onClick={()=>
setPage("notify")
}>
🔔 Notifications
</button>



<button onClick={()=>
setPage("premium")
}>
👑 Premium
</button>



<button onClick={()=>
setPage("earning")
}>
💰 Earning
</button>



<button onClick={()=>
setPage("setting")
}>
⚙️ Settings
</button>



<br/><br/>



<button onClick={logout}>
🚪 Logout
</button>







</div>

)

}


export default App;
