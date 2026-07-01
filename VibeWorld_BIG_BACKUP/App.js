import React,{useState,useEffect} from "react";

import "./App.css";


import {
auth,
db,
storage
} from "./firebase";


import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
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


// =======================
// STATES
// =======================


const [user,setUser] = useState(null);

const [email,setEmail] = useState("");

const [password,setPassword] = useState("");


const [page,setPage] = useState("home");


const [username,setUsername] =
useState("Satish");


const [text,setText] =
useState("");


const [file,setFile] =
useState(null);


const [posts,setPosts] =
useState([]);


const [reels,setReels] =
useState([]);


const [comment,setComment] =
useState("");


const [bio,setBio] =
useState("Welcome to VibeWorld 🌍");


const [profile,setProfile] =
useState("");


const [followers,setFollowers] =
useState(0);


const [messages,setMessages] =
useState([]);


const [msg,setMsg] =
useState("");


const [notify,setNotify] =
useState([]);


const [earning,setEarning] =
useState(0);
// =======================
// LOGIN CHECK 🔐
// =======================


useEffect(()=>{

const unsub =
onAuthStateChanged(
auth,
(u)=>{

setUser(u);

}
);


return ()=>unsub();


},[]);




// =======================
// SIGNUP
// =======================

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







// =======================
// CREATE POST 📸
// =======================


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


}









// =======================
// LOAD POSTS
// =======================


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
// =======================
// LIKE POST ⭐
// =======================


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






// =======================
// COMMENT 💬
// =======================


function addComment(){


if(!comment)return;


alert(
"💬 "+comment
);


setComment("");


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
// SHARE ↗️
// =======================


function sharePost(){


if(navigator.share){


navigator.share({

title:"VibeWorld 🌍"

});


}else{


alert("Shared ↗️");


}


}








// =======================
// REEL UPLOAD 🎬
// =======================


async function uploadReel(){


if(!file)return;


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


loadReels();


}









// =======================
// LOAD REELS 🎬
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
// LIKE REEL ⭐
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
// PROFILE SAVE 👤
// =======================

async function saveProfile(){

let url = profile;


if(file){

let pRef =
ref(
storage,
"profile/"+Date.now()
);


await uploadBytes(
pRef,
file
);


url =
await getDownloadURL(
pRef
);


}


setProfile(url);


alert("Profile Saved ✅");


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

time:new Date()
.toLocaleTimeString()

}

]);


setMsg("");


}








// =======================
// SEARCH 🔍
// =======================


function searchUser(value){


return posts.filter(

p=>

p.name

.toLowerCase()

.includes(

value.toLowerCase()

)

);


}









// =======================
// EARNING 💰
// =======================


function addEarning(){


setEarning(
earning+1
);


alert(
"Ad watched 💰"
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
// MAIN APP UI 📱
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

placeholder="Write something..."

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

{p.likes>0 ? "⭐":"☆"}

<br/>

Like

</button>






<input

placeholder="Comment..."

value={comment}

onChange={(e)=>
setComment(e.target.value)
}

/>


<button onClick={addComment}>

💬

<br/>

Comment

</button>







<button onClick={sharePost}>

↗️

<br/>

Share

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

)}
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


<br/><br/>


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
style={{
width:"100%",
height:"450px",
objectFit:"cover"
}}
/>

</div>

))}


































<h3>
👤 {r.user}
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






<button onClick={sharePost}>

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

})}

}


</div>

)}
{/* =======================
 PROFILE 👤
======================= */}


{page==="profile" && (

<div>

<h2>👤 Profile</h2>


<input

type="file"

onChange={(e)=>
setFile(e.target.files[0])
}

/>


<br/><br/>


<button onClick={saveProfile}>
Save Profile 📸
</button>



{profile &&

<img

src={profile}

style={{

width:"120px",

height:"120px",

borderRadius:"50%"

)}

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



<h3>
👥 Followers {followers}
</h3>



<button onClick={followUser}>
➕ Follow
</button>


</div>

)}







{/* =======================
 CHAT 💬
======================= */}


{page==="chat" && (

<div>


<h2>💬 Chat</h2>


<input

value={msg}

placeholder="Message..."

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

<small>{m.time}</small>

</p>

))}


</div>

)}








{/* =======================
 NOTIFICATION 🔔
======================= */}


{page==="notify" && (

<div>


<h2>
🔔 Notifications
</h2>


{notify.map((n,i)=>(

<p key={i}>
{n}
</p>

))}


</div>

)}








{/* =======================
 PREMIUM 👑
======================= */}


{page==="premium" && (

<div>


<h2>
👑 Premium
</h2>


<p>✔ Blue Tick</p>

<p>✔ Profile Boost</p>

<p>✔ Special Features</p>


<button>
Activate ⭐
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
Watch Ad 💰
</button>


</div>

)}
{/* =======================
 BOTTOM NAVIGATION 📱
======================= */}


<div style={{

position:"fixed",

bottom:"0",

left:"0",

right:"0",

background:"#111",

display:"flex",

justifyContent:"space-around",

padding:"10px",

borderTop:"1px solid gray"

}}>



<button onClick={()=>
setPage("home")
}>

🏠
<br/>
Home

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









{/* =======================
 EXTRA MENU ⚙️
======================= */}


<br/><br/>



<button onClick={()=>
setPage("notify")
}>

🔔 Notification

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





<br/><br/>




<button onClick={logout}>

🚪 Logout

</button>







</div>

)

}


export default App;
