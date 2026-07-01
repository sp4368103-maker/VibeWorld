import { useState,useEffect } from "react";
import { useUser } from "../context/UserContext";
import Comments from "../components/Comments";
import SaveButton from "../components/SaveButton";
import ViewCounter from "../components/ViewCounter";

import { db,storage } from "../firebase";

import {
collection,
addDoc,
getDocs,
updateDoc,
doc
} from "firebase/firestore";

import {
ref,
uploadBytes,
getDownloadURL
} from "firebase/storage";



export default function Reels(){
const {user}=useUser();


const [file,setFile]=useState(null);

const [reels,setReels]=useState([]);



// LOAD REELS 🎬

async function loadReels(){

const snap =
await getDocs(
collection(db,"reels")
);

let arr=[];

snap.forEach((d)=>{

arr.push({
id:d.id,
...d.data()
});

});

setReels(arr);

}



useEffect(()=>{

loadReels();

},[]);




// UPLOAD REEL 🚀

async function uploadReel(){


if(!file)return;


let reelRef =
ref(
storage,
"reels/"+Date.now()
);


await uploadBytes(
reelRef,
file
);


let url =
await getDownloadURL(
reelRef
);



await addDoc(
collection(db,"reels"),
{

user:user.email,

video:url,

likes:0,

views:0,

time:Date.now()

}

);


setFile(null);

loadReels();


}






// LIKE ⭐

async function likeReel(id,likes){


await updateDoc(
doc(db,"reels",id),
{

likes:likes+1

}
);


loadReels();


}






return(

<div>


<h1>🎬 Reels</h1>


<input

type="file"

accept="video/*"

onChange={(e)=>
setFile(e.target.files[0])
}

/>


<br/><br/>


<button onClick={uploadReel}>

🚀 Upload Reel

</button>





{reels.map((r)=>(


<div

key={r.id}

style={{

border:"1px solid gray",

borderRadius:"15px",

padding:"15px",

margin:"15px"

}}

>


<video

src={r.video}

controls

style={{

width:"100%",

height:"400px"

}}

/>


<h3>
👤 {r.user}
</h3>


<button onClick={()=>
likeReel(r.id,r.likes)
}>

⭐ {r.likes}

</button>



<Comments postId={r.id}/>
<SaveButton postId={r.id}/>
<ViewCounter id={r.id}/>


<button>

↗️ Share

</button>


<p>
👁 Views {r.views}
</p>


</div>


))}


</div>

)

}
