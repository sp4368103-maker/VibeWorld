import { createContext,useContext,useEffect,useState } from "react";

import { auth } from "../firebase";

import { onAuthStateChanged } from "firebase/auth";


const UserContext = createContext();


export function UserProvider({children}){


const [user,setUser]=useState(null);


useEffect(()=>{


const unsub = onAuthStateChanged(auth,(u)=>{

setUser(u);

});


return ()=>unsub();


},[]);



return(

<UserContext.Provider value={{user}}>

{children}

</UserContext.Provider>

)

}




export function useUser(){

return useContext(UserContext);

}
