import {useState,useEffect} from "react";

import {db,auth} from "./firebase";

import {
collection,
addDoc,
getDocs,
updateDoc,
doc
} from "firebase/firestore";

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut
} from "firebase/auth";


function App(){

const [login,setLogin]=useState(false);

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const [username,setUsername]=useState("");

const [page,setPage]=useState("home");


const [bio,setBio]=useState("Welcome 🌍");

const [followers,setFollowers]=useState(0);


const [post,setPost]=useState("");
const [photo,setPhoto]=useState("");

const [posts,setPosts]=useState([]);


const [likes,setLikes]=useState({});

const [comment,setComment]=useState("");

const [comments,setComments]=useState({});


const [reels,setReels]=useState([]);

const [chat,setChat]=useState("");

const [messages,setMessages]=useState([]);


const [earning,setEarning]=useState(0);



async function signup(){

await createUserWithEmailAndPassword(
auth,
email,
password
);

setLogin(true);

}



async function signin(){

await signInWithEmailAndPassword(
auth,
email,
password
);

setLogin(true);

}



function logout(){

signOut(auth);

setLogin(false);

}
async function addPost(){

if(post || photo){

let newPost={

user:email,
name:username,
text:post,
photo:photo,
likes:0,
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




useEffect(()=>{

loadPosts();

},[]);




function likePost(i){

setLikes({

...likes,

[i]:!likes[i]

});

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
function addReel(e){

let video =
URL.createObjectURL(
e.target.files[0]
);

setReels([
video,
...reels
]);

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
padding:"30px"
}}>


<h1>🌍 VibeWorld Login</h1>


<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>


<br/><br/>


<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>


<br/><br/>


<input
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
/>


<br/><br/>


<button onClick={signin}>
🔑 Login
</button>


<button onClick={signup}>
📝 Signup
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

<button onClick={()=>setPage("reels")}>
🎬 Reels
</button>

<button onClick={()=>setPage("chat")}>
💬 Chat
</button>

<button onClick={()=>setPage("earning")}>
💰 Earning
</button>
<button onClick={()=>setPage("premium")}>
👑 Premium
</button>


<br/><br/>


{page==="home" && (

<div>


<input
placeholder="Write post..."
value={post}
onChange={(e)=>setPost(e.target.value)}
/>


<br/>


<input
type="file"
onChange={(e)=>
setPhoto(
URL.createObjectURL(e.target.files[0])
)
}
/>


<br/>


<button onClick={addPost}>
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


<h3>👤 {p.name}</h3>


<p>{p.text}</p>


{p.photo &&
<img
src={p.photo}
style={{
width:"90%",
maxWidth:"350px"
}}
/>
}


<br/>


<button onClick={()=>likePost(i)}>
{likes[i] ? "🌟 Like":"☆ Like"}
</button>


<input
placeholder="Comment..."
value={comment}
onChange={(e)=>setComment(e.target.value)}
/>


<button onClick={()=>addComment(i)}>
💬
</button>


{comments[i] &&
comments[i].map((c,x)=>(
<p key={x}>💬 {c}</p>
))
}


</div>

))}


</div>

)}
{page==="profile" && (

<div>

<h2>👤 Profile</h2>

<h3>
{username}
</h3>

<input
value={bio}
onChange={(e)=>setBio(e.target.value)}
/>

<p>{bio}</p>


<h2>
👥 Followers {followers}
</h2>

<button onClick={()=>
setFollowers(followers+1)
}>
➕ Follow
</button>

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



{page==="earning" && (

<div>

<h2>💰 Creator Earning</h2>

<h3>
₹ {earning}
</h3>


<button onClick={()=>
setEarning(earning+10)
}>
▶️ Test Ad Income
</button>


</div>

)}



<br/>
{page==="premium" && (

<div>

<h2>👑 Premium Zone</h2>

<h3>Free Member</h3>

<button>
👑 Activate Premium
</button>

<h2>🚀 Benefits</h2>

<p>✔ Blue Tick</p>
<p>✔ Creator Boost</p>
<p>✔ Special Features</p>

</div>

)}


<button onClick={logout}>
🚪 Logout
</button>


</div>

)

}

export default App;
