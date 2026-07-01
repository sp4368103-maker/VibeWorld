import {useState,useEffect} from "react";

import {db,auth} from "./firebase";

import {
collection,
addDoc,
getDocs,
deleteDoc,
updateDoc,
doc
} from "firebase/firestore";


import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
onAuthStateChanged
} from "firebase/auth";



function App(){


// LOGIN SYSTEM

const [user,setUser]=useState(null);

const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [username,setUsername]=useState("");



// PAGES

const [page,setPage]=useState("home");



// PROFILE

const [profilePhoto,setProfilePhoto]=useState("");

const [bio,setBio]=useState(
"Welcome to VibeWorld 🌍"
);

const [followers,setFollowers]=useState(0);

const [following,setFollowing]=useState(false);



// POSTS

const [post,setPost]=useState("");

const [postImage,setPostImage]=useState("");

const [posts,setPosts]=useState([]);



// REELS

const [reel,setReel]=useState("");

const [reels,setReels]=useState([]);



// LIKE COMMENT SAVE

const [likes,setLikes]=useState({});

const [comment,setComment]=useState("");

const [comments,setComments]=useState({});

const [saved,setSaved]=useState([]);



// CHAT

const [chat,setChat]=useState("");

const [messages,setMessages]=useState([]);



// OTHER FEATURES

const [notifications,setNotifications]=useState([]);

const [search,setSearch]=useState("");

const [earning,setEarning]=useState(0);

const [premium,setPremium]=useState(false);

const [views,setViews]=useState({});
// AUTH FUNCTIONS

async function signup(){

await createUserWithEmailAndPassword(
auth,
email,
password
);

}



async function login(){

await signInWithEmailAndPassword(
auth,
email,
password
);

}



function logout(){

signOut(auth);

}



// CHECK USER LOGIN

useEffect(()=>{

const check =
onAuthStateChanged(
auth,
(currentUser)=>{

setUser(currentUser);

}
);

return ()=>check();

},[]);



// CREATE POST

async function createPost(){

if(post || postImage){

let newPost={

uid:user.uid,
name:username,
text:post,
image:postImage,
likes:0,
views:0,
time:new Date().toLocaleString()

};


await addDoc(
collection(db,"posts"),
newPost
);


setPosts([
newPost,
...posts
]);


setNotifications([
"🔔 New post created",
...notifications
]);


setPost("");
setPostImage("");

}

}



// LOAD POSTS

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


setPosts(all);

}



useEffect(()=>{

loadPosts();

},[]);
// LIKE SYSTEM

async function likePost(i){

setLikes({

...likes,

[i]:!likes[i]

});


setNotifications([
"🌟 Someone liked a post",
...notifications
]);

}



// COMMENT SYSTEM

function addComment(i){

if(comment){

setComments({

...comments,

[i]:[
...(comments[i] || []),
comment
]

});


setNotifications([
"💬 New comment added",
...notifications
]);


setComment("");

}

}



// SAVE POST

function savePost(p){

setSaved([

p,

...saved

]);


setNotifications([
"🔖 Post saved",
...notifications
]);

}



// DELETE POST

async function deletePost(id){

await deleteDoc(
doc(db,"posts",id)
);


setPosts(
posts.filter(
(p)=>p.id!==id
)
);

}



// EDIT POST

async function editPost(i){

let text =
prompt(
"Edit your post",
posts[i].text
);


if(text){

let update=[...posts];

update[i].text=text;

setPosts(update);

}

}



// SHARE POST

function sharePost(){

setNotifications([

"🔄 Post shared",

...notifications

]);

}



// VIEWS

function addView(i){

setViews({

...views,

[i]:(views[i] || 0)+1

});

}
// REELS SYSTEM

async function uploadReel(e){

let video =
URL.createObjectURL(
e.target.files[0]
);


let newReel={

video:video,
name:username,
likes:0,
views:0,
time:new Date().toLocaleString()

};


await addDoc(
collection(db,"reels"),
newReel
);


setReels([

newReel,

...reels

]);


setNotifications([
"🎬 New reel uploaded",
...notifications
]);

}



// LOAD REELS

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


setReels(all);

}



useEffect(()=>{

loadReels();

},[]);



// CHAT SYSTEM

function sendMessage(){

if(chat){

setMessages([

...messages,

{
text:chat,
time:new Date().toLocaleTimeString()
}

]);


setChat("");

}

}



// PROFILE SAVE

function saveProfile(){

setNotifications([

"👤 Profile updated",

...notifications

]);

}



// FOLLOW SYSTEM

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
// LOGIN PAGE

if(!user){

return(

<div style={{
background:"#0d0f17",
color:"white",
height:"100vh",
textAlign:"center",
padding:"30px"
}}>


<h1>🌍 VibeWorld</h1>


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


<button onClick={login}>
🔑 Login
</button>


<button onClick={signup}>
📝 Signup
</button>


</div>

)

}



// MAIN APP UI

return(

<div style={{
background:"#0d0f17",
color:"white",
minHeight:"100vh",
textAlign:"center",
padding:"15px"
}}>


<h1>
🌍 VibeWorld
</h1>


<button onClick={()=>setPage("home")}>
🏠 Home
</button>


<button onClick={()=>setPage("explore")}>
🔍 Explore
</button>


<button onClick={()=>setPage("reels")}>
🎬 Reels
</button>


<button onClick={()=>setPage("chat")}>
💬 Chat
</button>


<button onClick={()=>setPage("profile")}>
👤 Profile
</button>


<button onClick={()=>setPage("premium")}>
👑 Premium
</button>
<button onClick={()=>setPage("notify")}>
🔔 Notification
</button>


<button onClick={()=>setPage("earning")}>
💰 Earning
</button>


<button onClick={logout}>
🚪 Logout
</button>


<br/><br/>


<input
placeholder="🔍 Search..."
value={search}
onChange={(e)=>
setSearch(e.target.value)
}
/>


<br/><br/>



{/* HOME FEED */}


{page==="home" && (

<div>


<input
placeholder="What's happening?"
value={post}
onChange={(e)=>
setPost(e.target.value)
}
/>


<br/><br/>


<input
type="file"
onChange={(e)=>
setPostImage(
URL.createObjectURL(
e.target.files[0]
)
)
}
/>


<br/><br/>


<button onClick={createPost}>
Post 🚀
</button>



{posts.map((p,i)=>(

<div key={i}

style={{

border:"1px solid gray",

margin:"15px",

padding:"15px",

borderRadius:"15px"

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

width:"90%",

maxWidth:"350px",

borderRadius:"15px"

}}

/>

}


<p>
👁 {views[i] || 0} views
</p>
<button onClick={()=>likePost(i)}>
{likes[i] ? "🌟 Like" : "☆ Like"}
</button>


<button onClick={()=>savePost(p)}>
🔖 Save
</button>


<button onClick={sharePost}>
🔄 Share
</button>


<button onClick={()=>editPost(i)}>
✏️ Edit
</button>


<button onClick={()=>deletePost(p.id)}>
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


<button onClick={()=>addComment(i)}>
💬
</button>



{comments[i] &&

comments[i].map((c,index)=>(

<p key={index}>
💬 {c}
</p>

))

}


</div>

))

}


</div>

)}



{/* EXPLORE PAGE */}


{page==="explore" && (

<div>


<h2>
🔍 Explore
</h2>


{posts

.filter((p)=>

p.text
.toLowerCase()
.includes(
search.toLowerCase()
)

)

.map((p,i)=>(

<p key={i}>
👤 {p.name}: {p.text}
</p>

))

}


</div>

)}
{/* REELS PAGE */}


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


{reels.map((r,i)=>(

<div key={i}

style={{

height:"500px",

border:"1px solid gray",

margin:"15px",

borderRadius:"20px"

}}

>


<video

src={r.video}

width="280"

height="400"

controls

/>


<h3>
👤 {r.name}
</h3>


<div>


<button>
🌟 Like
</button>


<button>
💬 Comment
</button>


<button>
🔄 Share
</button>


<p>
👁 {r.views} Views
</p>


</div>


</div>

))

}


</div>

)}



{/* CHAT PAGE */}


{page==="chat" && (

<div>


<h2>
💬 Chat
</h2>


<input

value={chat}

placeholder="Message..."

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
{/* PROFILE PAGE */}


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
Save Profile 💾
</button>


<h3>
👥 Followers: {followers}
</h3>


<button onClick={followUser}>
{following ? "✔ Following":"➕ Follow"}
</button>


</div>

)}




{/* NOTIFICATION PAGE */}


{page==="notify" && (

<div>


<h2>
🔔 Notifications
</h2>


{notifications.map((n,i)=>(

<p key={i}>
{n}
</p>

))}


</div>

)}




{/* PREMIUM PAGE */}


{page==="premium" && (

<div>


<h2>
👑 Premium
</h2>


<h3>
{premium ? "✔️ VIP User":"Free User"}
</h3>


<button onClick={()=>

setPremium(true)

}>

👑 Activate Premium

</button>


<p>
✔ Blue Tick
</p>

<p>
✔ Creator Boost
</p>


</div>

)}
{/* EARNING PAGE */}


{page==="earning" && (

<div>


<h2>
💰 Creator Earning
</h2>


<h1>
₹ {earning}
</h1>


<button onClick={()=>

setEarning(

earning + 10

)

}>

▶️ Test Ad Income

</button>


<br/><br/>


<p>
📢 AdMob Ready
</p>


</div>

)}



{/* SAVED POSTS */}


{page==="saved" && (

<div>


<h2>
🔖 Saved Posts
</h2>


{saved.map((s,i)=>(

<div key={i}>


<p>
{s.text}
</p>


{s.image &&

<img

src={s.image}

width="200"

/>

}


</div>

))

}


</div>

)}



{/* FOOTER */}


<h3>
🌍 VibeWorld ©
</h3>


</div>

)

}


export default App;
