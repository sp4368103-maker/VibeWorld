import { useEffect,useState } from "react";

import { db } from "../firebase";

import {
doc,
getDoc,
setDoc,
updateDoc
} from "firebase/firestore";



export default function ViewCounter({id}){


const [views,setViews]=useState(0);



// ADD VIEW 👁

async function addView(){


const viewRef =
doc(db,"views",id);


const snap =
await getDoc(viewRef);



if(snap.exists()){


let oldViews =
snap.data().views;


await updateDoc(
viewRef,
{

views:oldViews+1

}
);


setViews(oldViews+1);


}else{


await setDoc(
viewRef,
{

views:1

}
);


setViews(1);


}


}




useEffect(()=>{

addView();

},[]);





return(

<p>

👁 Views: {views}

</p>

)

}

