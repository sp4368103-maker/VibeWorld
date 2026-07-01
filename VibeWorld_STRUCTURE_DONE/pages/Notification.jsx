export default function Notification(){

const notifications = [

"⭐ Someone liked your post",

"💬 New comment on your reel",

"👥 You got a new follower",

"🎬 Your reel is getting views",

"🌍 Welcome to VibeWorld"

];


return(

<div>

<h1>🔔 Notifications</h1>


{notifications.map((n,i)=>(

<div

key={i}

style={{

border:"1px solid gray",

borderRadius:"15px",

padding:"15px",

margin:"10px"

}}

>


<p>{n}</p>


</div>


))}


</div>

)

}
