import { useState } from "react";

export default function Profile(){

const [name,setName] = useState("Vibe User");
const [bio,setBio] = useState("Welcome to VibeWorld 🌍");
const [photo,setPhoto] = useState(null);

return(

<div>

<h1>👤 Profile</h1>

<img

src={
photo
? URL.createObjectURL(photo)
:"https://via.placeholder.com/120"
}

style={{
width:"120px",
height:"120px",
borderRadius:"50%"
}}

/>


<br/><br/>


<input
type="file"
onChange={(e)=>setPhoto(e.target.files[0])}
/>


<br/><br/>


<input
value={name}
onChange={(e)=>setName(e.target.value)}
/>


<br/><br/>


<input
value={bio}
onChange={(e)=>setBio(e.target.value)}
/>


<h2>{name}</h2>

<p>{bio}</p>


<div>

<button>👥 Followers 0</button>

<button>➡️ Following 0</button>

</div>


<br/>


<button>
⚙️ Edit Profile
</button>


</div>

)

}
