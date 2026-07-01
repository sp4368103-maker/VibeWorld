import { useState } from "react";

import { auth } from "../firebase";

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword
} from "firebase/auth";



export default function Auth(){


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");




// SIGNUP 📝

async function signup(){

try{

await createUserWithEmailAndPassword(
auth,
email,
password
);

alert("Account Created ✅");

}

catch(error){

alert(error.message);

}

}



// LOGIN 🔑

async function login(){

try{

await signInWithEmailAndPassword(
auth,
email,
password
);

alert("Login Success 🚀");

}

catch(error){

alert(error.message);

}

}





return(

<div>


<h1>🔐 VibeWorld Login</h1>


<input

placeholder="Email"

value={email}

onChange={(e)=>
setEmail(e.target.value)
}

/>


<br/><br/>


<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>
setPassword(e.target.value)
}

/>


<br/><br/>


<button onClick={login}>

🔑 Login

</button>



<button onClick={signup}>

📝 Signup

</button>



</div>

)

}
