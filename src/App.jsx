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
import BottomBar from "./components/BottomBar";


export default function App(){

const [page,setPage] = useState("home");
useEffect(()=>{
setPage("home");
},[]);
const [user,setUser] = useState(null);
const [loading,setLoading]=useState(false)
const [checking,setChecking]=useState(true);


useEffect(()=>{

const unsub =
onAuthStateChanged(auth,(u)=>{

setUser(u);
setChecking(false);


});

return ()=>unsub();

},[]);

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


{page=="home" && <Home setPage={setPage}/>}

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
{!page && <Home/>}

<BottomBar setPage={setPage}/>

</div>

)

}


