import { useState } from "react";

function App(){

const [page,setPage]=useState("home");

const [username,setUsername]=useState("Satish");
const [bio,setBio]=useState("I am satish pal ❤️😱🥰");

const [post,setPost]=useState("");

const [posts,setPosts]=useState([
{
text:"Welcome to VibeWorld 🌍",
time:new Date().toLocaleString()
}
]);

const [stars,setStars]=useState({});
const [comments,setComments]=useState({});
const [commentText,setCommentText]=useState("");

const [saved,setSaved]=useState([]);

const [followers,setFollowers]=useState(50);
const [follow,setFollow]=useState(false);

const [chat,setChat]=useState("");
const [messages,setMessages]=useState([]);

const [photo,setPhoto]=useState("👤");


function addPost(){

if(post){

setPosts([
{
text:post,
time:new Date().toLocaleString()
},
...posts
]);

setPost("");

}

}


function starPost(i){

setStars({
...stars,
[i]:!stars[i]
});

}


function savePost(p){

setSaved([
...saved,
p
]);

}
function addComment(i){

if(commentText){

setComments({
...comments,
[i]:[
...(comments[i] || []),
commentText
]
});

setCommentText("");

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


return (

<div style={{
background:"#0d0f17",
color:"white",
minHeight:"100vh",
textAlign:"center",
padding:"20px"
}}>


<h1>🌍 VibeWorld</h1>


<button onClick={()=>setPage("home")}>
🏠 Home
</button>

<button onClick={()=>setPage("profile")}>
👤 Profile
</button>

<button onClick={()=>setPage("saved")}>
🚀 Saved
</button>


<br/><br/>


{page==="home" && (

<div>

<input
placeholder="Share your vibe..."
value={post}
onChange={(e)=>setPost(e.target.value)}
/>

<button onClick={addPost}>
Post 🚀
</button>


{
posts.map((p,i)=>(

<div key={i}
style={{
border:"1px solid gray",
margin:"15px",
padding:"15px",
borderRadius:"15px"
}}
>

<h2>{photo} {username}</h2>

<p>{p.text}</p>

<small>⏰ {p.time}</small>

<br/><br/>

<button onClick={()=>starPost(i)}>
{stars[i] ? "🌟" : "☆"} Like
</button>

<button onClick={()=>savePost(p)}>
🚀 Save
</button>

<br/><br/>

<input
placeholder="Comment..."
onChange={(e)=>setCommentText(e.target.value)}
/>

<button onClick={()=>addComment(i)}>
💬
</button>
{comments[i] &&
comments[i].map((c,index)=>(

<p key={index}>
💬 {c}
</p>

))}

</div>

))

}

</div>

)}



{page==="profile" && (

<div>

<h1>{photo}</h1>

<input
type="file"
onChange={(e)=>{
setPhoto(
URL.createObjectURL(e.target.files[0])
)
}}
/>


<h2>{username}</h2>

<input
value={bio}
onChange={(e)=>setBio(e.target.value)}
/>

<p>{bio}</p>


<h3>
Followers: {followers}
</h3>

<button onClick={()=>{

setFollow(!follow)

if(!follow){
setFollowers(followers+1)
}else{
setFollowers(followers-1)
}

}}>

{follow ? "✔ Following" : "➕ Follow"}

</button>

</div>

)}



{page==="saved" && (

<div>

<h2>🚀 Saved Posts</h2>

{saved.map((s,i)=>(

<p key={i}>
{s.text}
</p>

))}

</div>

)}



<h2>💬 Chat</h2>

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

)

}

export default App;
