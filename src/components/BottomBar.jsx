export default function BottomBar({setPage}){


const buttons = [

["home","🏠"],
["reels","🎬"],
["explore","🌎"],
["search","🔎"],
["chat","💬"],
["profile","👤"]

];



return(

<div

style={{

position:"fixed",

bottom:"10px",

left:"10px",

right:"10px",

background:"rgba(30,30,30,0.9)",

backdropFilter:"blur(10px)",

borderRadius:"25px",

display:"flex",

justifyContent:"space-around",

padding:"12px",

zIndex:"1000"

}}

>


{buttons.map((b)=>(


<button

key={b[0]}

onClick={()=>setPage(b[0])}

style={{

fontSize:"25px",

background:"transparent",

border:"none"

}}

>

{b[1]}

</button>


))}


</div>

)

}
