import { useState,useEffect } from "react";

export default function Home(){

const [star,setStar]=useState(false);
const [commentOpen,setCommentOpen]=useState(false);
const [comment,setComment]=useState("");
const [views,setViews]=useState(0);


// AUTO VIEW COUNT 👁️
useEffect(()=>{

setViews(v=>v+1);

},[]);


// SHARE ↗️
function sharePost(){

if(navigator.share){

navigator.share({
title:"VibeWorld 🌍",
text:"Check this post on VibeWorld 🔥"
});

}else{

alert("Share ready ↗️");

}

}




return(
<div style={{
color:"white",
padding:"10px",
paddingBottom:"90px"
}}>

<h1>🌍 VibeWorld</h1>


<div style={{
background:"#111",
borderRadius:"15px",
padding:"10px"
}}>


<h3>👤 Satish</h3>


<img
src="https://picsum.photos/400/500"
style={{
width:"100%",
borderRadius:"15px"
}}
/>


<p>Welcome to VibeWorld 🌍</p>



<div style={{
display:"flex",
justifyContent:"space-around",
fontSize:"22px"
}}>


<div onClick={()=>setStar(!star)}>
{star?"⭐":"☆"}<br/>
Star
</div>


<div onClick={()=>setCommentOpen(!commentOpen)}>
💬<br/>
Comment
</div>


<div onClick={sharePost}>
↗️<br/>
Share
</div>


<div>
👁️ {views}<br/>
Show
</div>


</div>




{commentOpen &&

<div>

<br/>

<input
placeholder="Write comment..."
value={comment}
onChange={(e)=>setComment(e.target.value)}
/>


<p>{comment}</p>

</div>

}


</div>

</div>
)

}
