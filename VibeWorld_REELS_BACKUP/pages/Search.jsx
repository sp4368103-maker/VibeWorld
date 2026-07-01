import { useState } from "react";

export default function Search(){

const [search,setSearch] = useState("");

const users=[
"Creator One",
"Vibe Star",
"Satish Creator",
"Music World",
"Funny Videos"
];


return(

<div>

<h1>🔍 Search</h1>


<input

placeholder="Search..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

style={{
padding:"10px",
width:"80%"
}}

/>


<br/><br/>


{users

.filter((u)=>

u.toLowerCase()
.includes(search.toLowerCase())

)

.map((u,i)=>(


<div

key={i}

style={{
border:"1px solid gray",
borderRadius:"15px",
margin:"10px",
padding:"10px"
}}

>


<h3>👤 {u}</h3>


<button>
Follow ➕
</button>


</div>


))}


</div>

)

}
