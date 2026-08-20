import { useState } from "react";
import { API_URL } from "@/config";


export default function Login(){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const login = async(e:React.FormEvent)=>{

e.preventDefault();


const res = await fetch(
`${API_URL}/api/auth/login`,
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

});


const data = await res.json();


if(data.token){

localStorage.setItem(
"token",
data.token
);


alert("Login successful");

window.location.href="/admin/dashboard";


}else{

alert(data.message);

}


};


return (

<div className="min-h-screen flex items-center justify-center">

<form
onSubmit={login}
className="w-full max-w-md p-8 border rounded-2xl space-y-4"
>

<h1 className="text-3xl font-bold">
Admin Login
</h1>


<input

className="w-full border p-3 rounded"

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>


<input

className="w-full border p-3 rounded"

placeholder="Password"

type="password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>


<button

className="w-full bg-black text-white p-3 rounded"

>

Login

</button>


</form>

</div>

)

}