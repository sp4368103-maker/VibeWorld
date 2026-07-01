import { useState } from "react";

export default function Reels(){

const [file,setFile] = useState(null);
const [reels,setReels] = useState([]);

function uploadReel(){

if(!file) return;

let newReel = {
id:Date.now(),
video:URL.createObjectURL(file),
likes:0
};

setReels([newReel,...reels]);

setFile(null);

}


function likeReel(id){

setReels(
reels.map((r)=>
r.id===id
? {...r,likes:r.likes+1}
:r
)
);

}


return(

<div>

<h1>🎬 Reels</h1>


<input
type="file"
accept="video/*"
onChange={(e)=>setFile(e.target.files[0])}
/>


<br/><br/>


<button onClick={uploadReel}>
🚀 Upload Reel
</button>


<br/><br/>


{reels.map((r)=>(

<div

key={r.id}

style={{
border:"1px solid gray",
borderRadius:"20px",
padding:"15px",
margin:"15px"
}}

>


<video

src={r.video}

controls

style={{
width:"100%",
height:"450px"
}}

/>


<br/>


<button onClick={()=>likeReel(r.id)}>
⭐ Like {r.likes}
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
