import { useState } from "react";

function App(){

const [page,setPage]=useState("home");

const [username,setUsername]=useState("Satish");
const [bio,setBio]=useState("I am Satish Pal ❤️🌍");

const [profilePhoto,setProfilePhoto]=useState("");

const [post,setPost]=useState("");
const [postPhoto,setPostPhoto]=useState("");

const [posts,setPosts]=useState([
{
text:"Welcome to VibeWorld 🌍",
photo:"",
time:new Date().toLocaleString()
}
]);

const [stars,setStars]=useState({});
const [comments,setComments]=useState({});
const [comment,setComment]=useState("");

const [saved,setSaved]=useState([]);

const [followers,setFollowers]=useState(50);
const [follow,setFollow]=useState(false);

const [chat,setChat]=useState("");
const [messages,setMessages]=useState([]);


function addPost(){

if(post || postPhoto){

setPosts([
{
text:post,
photo:postPhoto,
time:new Date().toLocaleString()
},
...posts
]);

setPost("");
setPostPhoto("");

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
function deletePost(i){

let newPosts = posts.filter((p,index)=> index !== i);

setPosts(newPosts);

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


<br/><br/>


<input
type="file"
onChange={(e)=>
setPostPhoto(
URL.createObjectURL(e.target.files[0])
)
}
/>


<br/><br/>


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

<h2>
{profilePhoto ? 
<img 
src={profilePhoto}
width="50"
height="50"
/>
:
"👤"
}

 {username}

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

<br/>

<small>
⏰ {p.time}
</small>

<br/><br/>

<button onClick={()=>starPost(i)}>
{stars[i] ? "🌟" : "☆"} Like
</button>


<button onClick={()=>savePost(p)}>
🚀 Save
</button>
<button onClick={()=>deletePost(i)}>
🗑️ Delete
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

<h2>👤 Profile</h2>

<input
type="file"
onChange={(e)=>
setProfilePhoto(
URL.createObjectURL(e.target.files[0])
)
}
/>

<br/>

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

<h2>{username}</h2>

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

{follow ? "✔ Following" : "➕ Follow"}

</button>

</div>

)}



{page==="saved" && (

<div>

<h2>🚀 Saved Posts</h2>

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



<h2>💬 Chat</h2>

<input
placeholder="Message..."
value={chat}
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
