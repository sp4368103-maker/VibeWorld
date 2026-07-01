import { useState,useEffect } from "react";
import FollowCount from "../components/FollowCount";

import { useUser } from "../context/UserContext";

import { db,storage } from "../firebase";

import {
doc,
setDoc,
getDoc
} from "firebase/firestore";

import {
ref,
uploadBytes,
getDownloadURL
} from "firebase/storage";



export default function Profile(){
const {user}=useUser();


const [name,setName]=useState("");

const [bio,setBio]=useState("");

const [photo,setPhoto]=useState("");

const [file,setFile]=useState(null);



// LOAD PROFILE 👤

async function loadProfile(){

const snap =
await getDoc(
doc(db,"profile","myprofile")
);


if(snap.exists()){

let data=snap.data();

setName(data.name);

setBio(data.bio);

setPhoto(data.photo);

}

}



useEffect(()=>{

loadProfile();

},[]);




// SAVE PROFILE 💾

async function saveProfile(){


let imageUrl = photo;


if(file){

let imageRef =
ref(
storage,
"profile/"+Date.now()
);


await uploadBytes(
imageRef,
file
);


imageUrl =
await getDownloadURL(
imageRef
);

}



await setDoc(
doc(db,"profile","myprofile"),
{

name:name,

bio:bio,

photo:imageUrl

}

);


alert("Profile Saved 🔥");


loadProfile();


}






return(

<div>


<h1>👤 Profile</h1>
{user &&

<FollowCount email={user.email}/>

}


{photo &&

<img

src={photo}

style={{

width:"120px",

height:"120px",

borderRadius:"50%"

}}

/>

}


<br/>


<input

type="file"

accept="image/*"

onChange={(e)=>
setFile(e.target.files[0])
}

/>


<br/><br/>


<input

placeholder="Name"

value={name}

onChange={(e)=>
setName(e.target.value)
}

/>


<br/><br/>


<input

placeholder="Bio"

value={bio}

onChange={(e)=>
setBio(e.target.value)
}

/>


<br/><br/>


<button onClick={saveProfile}>

💾 Save Profile

</button>



</div>

)

}
