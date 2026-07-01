import {useState} from "react";

function App(){

const [login,setLogin]=useState(false);

const [username,setUsername]=useState("");
const [password,setPassword]=useState("");

const [page,setPage]=useState("home");

const [bio,setBio]=useState("Welcome to VibeWorld 🌍");

const [profile,setProfile]=useState("");

const [post,setPost]=useState("");
const [postImage,setPostImage]=useState("");

const [posts,setPosts]=useState([]);

const [likes,setLikes]=useState({});

const [comments,setComments]=useState({});
const [comment,setComment]=useState("");

const [saved,setSaved]=useState([]);

const [followers,setFollowers]=useState(0);
const [following,setFollowing]=useState(false);

const [notifications,setNotifications]=useState([]);

const [chat,setChat]=useState("");
const [messages,setMessages]=useState([]);

const [search,setSearch]=useState("");

const [reels,setReels]=useState([]);



function createPost(){

if(post || postImage){

const newPost={
user:username,
text:post,
image:postImage,
time:new Date().toLocaleString()
};

setPosts([
newPost,
...posts
]);

setNotifications([
"🔔 New post uploaded",
...notifications
]);

setPost("");
setPostImage("");

}

}



function likePost(i){

setLikes({
...likes,
[i]:!likes[i]
});

setNotifications([
"🌟 Someone liked a post",
...notifications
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



function deletePost(i){

setPosts(
posts.filter(
(p,index)=>index!==i
)
);

}



function sendMessage(){

if(chat){

setMessages([
...messages,
chat
]);

setChat("");

}

}



if(!login){

return(

<div style={{
textAlign:"center",
padding:"20px"
}}>

<h1>🌍 VibeWorld Login</h1>

<input
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
/>

<br/><br/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<br/><br/>

<button onClick={()=>setLogin(true)}>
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


<h1>🌍 VibeWorld</h1>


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


<button onClick={()=>setPage("notification")}>
🔔 Notification
</button>


<br/><br/>


<input
placeholder="🔍 Search..."
onChange={(e)=>setSearch(e.target.value)}
/>


<br/><br/>


{page==="home" && (

<div>


<input
placeholder="What's happening?"
value={post}
onChange={(e)=>setPost(e.target.value)}
/>


<br/><br/>


<input
type="file"
onChange={(e)=>
setPostImage(
URL.createObjectURL(e.target.files[0])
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
}}>


<h2>👤 {p.user}</h2>

<p>{p.text}</p>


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


<br/>

<small>
⏰ {p.time}
</small>


<br/><br/>


<button onClick={()=>likePost(i)}>
{likes[i] ? "🌟 Like" : "☆ Like"}
</button>


<button onClick={()=>savePost(p)}>
🔖 Save
</button>


<button onClick={()=>deletePost(i)}>
🗑 Delete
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

<h2>👤 My Profile</h2>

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

setFollowing(!following)

if(!following){
setFollowers(followers+1)
}else{
setFollowers(followers-1)
}

}}>

{following ? "✔ Following":"➕ Follow"}

</button>


</div>

)}



{page==="saved" && (

<div>

<h2>🔖 Saved Posts</h2>

{saved.map((s,i)=>(

<div key={i}>

<p>{s.text}</p>

{s.image &&
<img
src={s.image}
width="200"
/>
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
onChange={(e)=>
setReels([
...reels,
URL.createObjectURL(e.target.files[0])
])
}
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

<h2>💬 Chat</h2>

<input
value={chat}
placeholder="Message..."
onChange={(e)=>setChat(e.target.value)}
/>

<button onClick={sendMessage}>
Send 🚀
</button>


{messages.map((m,i)=>(

<p key={i}>
💬 {m}
</p>

))}

</div>

)}



{page==="notification" && (

<div>

<h2>🔔 Notifications</h2>

{notifications.map((n,i)=>(

<p key={i}>
{n}
</p>

))}

</div>

)}


<br/>

<button onClick={()=>setLogin(false)}>
🚪 Logout
</button>


</div>

)

}

export default App;
