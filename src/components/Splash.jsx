import { useEffect } from "react";


export default function Splash({finish}){


useEffect(()=>{
const timer=setTimeout(()=>{
finish();
},2500);

return ()=>clearTimeout(timer);
},[]);


return(

<div

style={{

height:"100vh",

background:"linear-gradient(135deg,#050505,#1b1b1b)",

color:"white",

display:"flex",

flexDirection:"column",

justifyContent:"center",

alignItems:"center"

}}

>


<h1

style={{

fontSize:"50px",

letterSpacing:"2px"

}}

>

🌍 VibeWorld

</h1>



<h2>

✨ Connect The World ✨

</h2>



<p>

Loading...

</p>


</div>

)

}
