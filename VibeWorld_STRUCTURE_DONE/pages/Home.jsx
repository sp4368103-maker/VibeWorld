import { useState } from "react";

export default function Home(){

const [text,setText] = useState("");
const [posts,setPosts] = useState([]);

function uploadPost(){

if(!text) return;

let newPost = {
id:Date.now(),
user:"VibeWorld User",
text:text,
likes:0,
comments:[]
};

setPosts([newPost,...posts]);
setText("");

}


function likePost(id){

setPosts(
posts.map((p)=>
p.id===id
? {...p,likes:p.likes+1}
:p
)
);

}


return(

<div>

<h1>🏠 Home</h1>


<input
placeholder="What's happening?"
value={text}
onChange={(e)=>setText(e.target.value)}
style={{
padding:"10px",
width:"80%"
}}
/>


<br/><br/>


<button onClick={uploadPost}>
📤 Upload Post
</button>


<br/><br/>


{posts.map((p)=>(

<div
key={p.id}

style={{
border:"1px solid gray",
borderRadius:"20px",
padding:"15px",
margin:"15px"
}}

>


<h3>👤 {p.user}</h3>

<p>{p.text}</p>


<button onClick={()=>likePost(p.id)}>
⭐ Like {p.likes}
</button>


<button>
💬 Comment
</button>


<button>
↗️ Share
</button>


</div>

))}


</div>

)

}
