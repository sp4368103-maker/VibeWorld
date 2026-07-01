import {useState,useEffect} from "react";

import {db} from "./firebase";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from "firebase/firestore";

function App(){

const [login,setLogin]=useState(false);
const [username,setUsername]=useState("");

const [page,setPage]=useState("home");

const [bio,setBio]=useState("Welcome to VibeWorld 🌍");
const [profile,setProfile]=useState("");

const [post,setPost]=useState("");
const [photo,setPhoto]=useState("");

const [posts,setPosts]=useState([]);

const [likes,setLikes]=useState({});
const [comments,setComments]=useState({});
const [comment,setComment]=useState("");

const [saved,setSaved]=useState([]);

const [followers,setFollowers]=useState(50);
const [follow,setFollow]=useState(false);

const [messages,setMessages]=useState([]);
const [chat,setChat]=useState("");

const [notify,setNotify]=useState([]);

const [reels,setReels]=useState([]);

const [views,setViews]=useState({});

const [search,setSearch]=useState("");

const [privateAcc,setPrivateAcc]=useState(false);
const [editIndex,setEditIndex]=useState(null);
const [premium,setPremium]=useState(false);
const [earning,setEarning]=useState(0);
const [password,setPassword]=useState("");
const [online,setOnline]=useState(true);



function loginUser(){

if(username){
setLogin(true);
}

}

async function addPost(){

if(post || photo){

let newPost={
name:username,
text:post,
photo:photo,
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

setNotify([
"🚀 New post uploaded",
...notify
]);

setPost("");
setPhoto("");

}

}


async function loadPosts(){

let data = await getDocs(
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
async function loadReels(){

let data = await getDocs(
collection(db,"reels")
);

let all=[];

data.forEach((item)=>{

all.push(
item.data().video
);

});

setReels(all);

}


useEffect(()=>{

loadPosts();
loadReels();

},[]);







function likePost(i){

setLikes({
...likes,
[i]:!likes[i]
});

}



function deletePost(i){

setPosts(
posts.filter((p,index)=>index!==i)
);

}
function savePost(p){

setSaved([
p,
...saved
]);

}



function addComment(i){

if(comment){

setComments({
...comments,
[i]:[
...(comments[i] || []),
comment
]
});

setComment("");

}

}



function sendChat(){

if(chat){

setMessages([
...messages,
chat
]);

setChat("");

}

}



function sharePost(){

setNotify([
"🔄 Someone shared a post",
...notify
]);

}



async function addReel(e){

let video = URL.createObjectURL(e.target.files[0]);

await addDoc(
collection(db,"reels"),
{
video:video,
name:username,
time:new Date().toLocaleString()
}
);

setReels([
video,
...reels
]);

setNotify([
"🎬 New reel uploaded",
...notify
]);

}

function editPost(i){

let newText = prompt("Edit post", posts[i].text);

if(newText){

let update=[...posts];

update[i].text=newText;

setPosts(update);

}

}


function boostPost(){

setPremium(true);

setNotify([
"👑 Premium activated",
...notify
]);

}


function earnMoney(){

setEarning(earning+10);

setNotify([
"💰 ₹10 Added",
...notify
]);

}



if(!login){

return(

<div style={{
textAlign:"center",
padding:"30px"
}}>

<h1>🌍 VibeWorld</h1>

<input
placeholder="Enter username"
onChange={(e)=>setUsername(e.target.value)}
/>

<br/><br/>

<button onClick={loginUser}>
Login 🚀
</button>

</div>

)

}
return(

<div style={{
background:"#0d0f17",
color:"white",
minHeight:"100vh",
textAlign:"center",
padding:"15px"
}}>

<h1>
🌍 VibeWorld ✔️
</h1>


<button onClick={()=>setPage("home")}>
🏠 Home
</button>

<button onClick={()=>setPage("profile")}>
👤 Profile
</button>

<button onClick={()=>setPage("saved")}>
🔖 Saved
</button>

<button onClick={()=>setPage("reels")}>
🎬 Reels
</button>

<button onClick={()=>setPage("chat")}>
💬 Chat
</button>

<button onClick={()=>setPage("notify")}>
🔔 Notification
</button>

<button onClick={()=>setPage("setting")}>
⚙️ Settings
</button>

<button onClick={()=>setPage("premium")}>
👑 Premium
</button>


<br/><br/>


<input
placeholder="🔍 Search"
onChange={(e)=>setSearch(e.target.value)}
/>


<br/><br/>


{page==="home" && (

<div>


<input
placeholder="Write post..."
value={post}
onChange={(e)=>setPost(e.target.value)}
/>


<br/><br/>


<input
type="file"
onChange={(e)=>
setPhoto(
URL.createObjectURL(e.target.files[0])
)
}
/>


<br/><br/>


<button onClick={addPost}>
Post 🚀
</button>
{posts.map((p,i)=>(

<div key={i}
style={{
border:"1px solid gray",
borderRadius:"15px",
padding:"15px",
margin:"15px"
}}>


<h2>
👤 {p.name} ✔️
</h2>


<p>{p.text}</p>


{p.photo &&

<img
src={p.photo}
style={{
width:"90%",
maxWidth:"350px",
borderRadius:"15px"
}}
/>

}


<p>
⏰ {p.time}
</p>


<p>
👁️ Views {views[i] || 0}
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


<button onClick={()=>deletePost(i)}>
🗑 Delete
</button>
<button onClick={()=>editPost(i)}>
✏️ Edit
</button>


<br/><br/>


<input
placeholder="Comment..."
value={comment}
onChange={(e)=>setComment(e.target.value)}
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
{page==="profile" && (

<div>

<h2>👤 My Profile ✔️</h2>

<input
type="file"
onChange={(e)=>
setProfile(
URL.createObjectURL(e.target.files[0])
)
}
/>

<br/><br/>

{profile &&

<img
src={profile}
style={{
width:"120px",
height:"120px",
borderRadius:"50%",
objectFit:"cover"
}}
/>

}

<h2>{username}</h2>

<input
value={bio}
onChange={(e)=>setBio(e.target.value)}
/>

<p>{bio}</p>


<h2>
Followers: {followers}
</h2>


<button onClick={()=>{

setFollow(!follow)

if(!follow){
setFollowers(followers+1)
}else{
setFollowers(followers-1)
}

}}>

{follow ? "✔️ Following":"➕ Follow"}

</button>

</div>

)}



{page==="saved" && (

<div>

<h2>🔖 Saved Posts</h2>

{saved.map((s,i)=>(

<div key={i}>

<p>{s.text}</p>

{s.photo &&
<img src={s.photo} width="200"/>
}

</div>

))}

</div>

)}



{page==="reels" && (

<div>

<h2>🎬 Reels</h2>

<input
type="file"
accept="video/*"
onChange={addReel}
/>


{reels.map((r,i)=>(

<video
key={i}
src={r}
width="250"
controls
/>

))}

</div>

)}



{page==="chat" && (

<div>

<h2>💬 Chat / DM</h2>

<input
value={chat}
placeholder="Message..."
onChange={(e)=>setChat(e.target.value)}
/>

<button onClick={sendChat}>
Send 🚀
</button>

{messages.map((m,i)=>(

<p key={i}>
💬 {m}
</p>

))}

</div>

)}



{page==="notify" && (

<div>

<h2>🔔 Notifications</h2>

{notify.map((n,i)=>(

<p key={i}>
{n}
</p>

))}

</div>

)}



{page==="setting" && (

<div>

<h2>⚙️ Settings</h2>

<button onClick={()=>
setPrivateAcc(!privateAcc)
}>

{privateAcc ? "🔒 Private":"🌍 Public"}

</button>

</div>

)}



<br/>

{page==="premium" && (

<div>

<h2>👑 Premium Zone</h2>

<h3>
{premium ? "✔️ VIP Member":"Free Member"}
</h3>

<button onClick={boostPost}>
👑 Activate Premium
</button>


<br/><br/>


<h2>💰 Creator Earnings</h2>

<h3>
₹ {earning}
</h3>

<button onClick={earnMoney}>
▶️ Watch Ads & Earn
</button>


<br/><br/>


<h2>
{online ? "🟢 Online":"⚫ Offline"}
</h2>


<h2>
📊 Total Posts: {posts.length}
</h2>


<h2>
👥 Followers: {followers}
</h2>


</div>

)}
<button onClick={()=>setLogin(false)}>
🚪 Logout
</button>


</div>

)

}

export default App;
