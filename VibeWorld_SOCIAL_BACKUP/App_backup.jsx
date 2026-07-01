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

const [username,setUsername]=useState("Satish");

const [post,setPost]=useState("");

const [posts,setPosts]=useState([]);

const [bio,setBio]=useState(
"I am satish pal ❤️😱🥰"
);

const [followers,setFollowers]=useState(50);

const [following,setFollowing]=useState(false);

const [liked,setLiked]=useState({});

const [saved,setSaved]=useState([]);

const [comments,setComments]=useState({});

const [notify,setNotify]=useState([]);

const [chat,setChat]=useState("");

const [messages,setMessages]=useState([]);

const [page,setPage]=useState("home");
useEffect(()=>{

async function loadPosts(){

const data = await getDocs(
collection(db,"posts")
);

setPosts(
data.docs.map(d=>({
id:d.id,
...d.data()
}))
);

}

loadPosts();

},[]);



async function makePost(){

if(post){

const newPost={
user:username,
text:post,
time:new Date().toLocaleString()
};

await addDoc(
collection(db,"posts"),
newPost
);

setPosts([
...posts,
newPost
]);

setNotify([
...notify,
"New post 🔔"
]);

setPost("");

}

}
function likePost(i){

setLiked({
...liked,
[i]:!liked[i]
});

}


function savePost(p){

setSaved([
...saved,
p
]);

}


return(

<div style={{
textAlign:"center"
}}>

<h1>🌎 VibeWorld</h1>


<button onClick={()=>setPage("home")}>
🏠 Home
</button>

<button onClick={()=>setPage("profile")}>
👤 Profile
</button>

<button onClick={()=>setPage("saved")}>
🔖 Saved
</button>


{page==="profile" && (

<div>

<h2>👤 {username}</h2>

<p>{bio}</p>

<h3>
Followers: {followers}
</h3>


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
{page==="home" && (

<div>

<br/>

<input
placeholder="Share your vibe..."
value={post}
onChange={(e)=>setPost(e.target.value)}
/>

<button onClick={makePost}>
Post 🚀
</button>


{posts.map((p,i)=>(

<div key={i}
style={{
border:"1px solid gray",
margin:"10px",
padding:"10px",
borderRadius:"10px"
}}>

<h2>👤 {p.user}</h2>

<p>{p.text}</p>

<small>{p.time}</small>

<br/>


<button onClick={()=>likePost(i)}>
{liked[i] ? "🌟 Like" : "☆ Like"}
</button>


<button onClick={()=>savePost(p)}>
🔖 Save
</button>


<br/>

<input
placeholder="Comment..."
onChange={(e)=>{
setComments({
...comments,
[i]:e.target.value
})
}}
/>

<p>💬 {comments[i]}</p>


</div>

))}

</div>

)}



{page==="saved" && (

<div>

<h2>🔖 Saved Posts</h2>

{saved.map((s,i)=>(
<p key={i}>{s.text}</p>
))}

</div>

)}



<h2>💬 Chat</h2>

<input
placeholder="Message..."
onChange={(e)=>setChat(e.target.value)}
/>

<button onClick={()=>{
setMessages([
...messages,
chat
])
}}>
Send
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
