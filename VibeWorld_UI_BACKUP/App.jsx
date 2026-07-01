import { useState,useEffect } from "react";

import Auth from "./pages/Auth";

import { auth } from "./firebase";

import { onAuthStateChanged } from "firebase/auth";
import Home from "./pages/Home";
import Reels from "./pages/Reels";
import Profile from "./pages/Profile";
import Chat from "./pages/Chat";
import Search from "./pages/Search";
import Notification from "./pages/Notification";
import Settings from "./pages/Settings";
import Trending from "./pages/Trending";
import Stories from "./pages/Stories";
import Explore from "./pages/Explore";
import Dashboard from "./pages/Dashboard";
import Splash from "./components/Splash";


export default function App(){

const [page,setPage] = useState("home");
const [user,setUser] = useState(null);
const [loading,setLoading]=useState(true);


useEffect(()=>{

const unsub =
onAuthStateChanged(auth,(u)=>{

setUser(u);

});

return ()=>unsub();

},[]);

if(loading){

return <Splash finish={()=>setLoading(false)}/>

}
if(!user){

return <Auth/>

}



return(

<div
style={{
background:"#111",
color:"white",
minHeight:"100vh",
textAlign:"center",
padding:"20px"
}}
>


<h1>🌍 VibeWorld</h1>


{page==="home" && <Home/>}

{page==="reels" && <Reels/>}

{page==="profile" && <Profile/>}

{page==="chat" && <Chat/>}

{page==="search" && <Search/>}

{page==="notification" && <Notification/>}
{page==="settings" && <Settings/>}
{page==="trending" && <Trending/>}
{page==="stories" && <Stories/>}
{page==="explore" && <Explore/>}
{page==="dashboard" && <Dashboard/>}



<div
style={{
position:"fixed",
bottom:"0",
left:"0",
right:"0",
background:"#000",
display:"flex",
justifyContent:"space-around",
padding:"10px"
}}
>


<button onClick={()=>setPage("home")}>
🏠
</button>


<button onClick={()=>setPage("reels")}>
🎬
</button>


<button onClick={()=>setPage("search")}>
🔍
</button>


<button onClick={()=>setPage("chat")}>
💬
</button>


<button onClick={()=>setPage("profile")}>
👤
</button>


<button onClick={()=>setPage("notification")}>
🔔
</button>
<button onClick={()=>setPage("settings")}>
⚙️
</button>
<button onClick={()=>setPage("trending")}>
🔥
</button>
<button onClick={()=>setPage("stories")}>
📖
</button>
<button onClick={()=>setPage("explore")}>
🌎
</button>
<button onClick={()=>setPage("dashboard")}>
📊
</button>


</div>


</div>

)

}
