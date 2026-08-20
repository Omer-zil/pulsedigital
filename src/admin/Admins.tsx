import { useEffect, useState } from "react";
import { API_URL } from "@/config";


type Admin = {

  id:number;
  name:string;
  email:string;
  createdAt:string;

};



export default function Admins(){


const [admins,setAdmins] = useState<Admin[]>([]);



const [form,setForm] = useState({

name:"",
email:"",
password:""

});




const token = localStorage.getItem("token");



const headers = {

Authorization:`Bearer ${token}`,

"Content-Type":"application/json"

};






// Load admins

const loadAdmins = async()=>{


try{


const res = await fetch(

`${API_URL}/api/admins`,

{
headers
}

);



const data = await res.json();


setAdmins(data);



}catch(error){

console.log(error);

}


};







useEffect(()=>{


loadAdmins();


},[]);









// Create admin

const createAdmin = async(
e:React.FormEvent
)=>{


e.preventDefault();



try{


await fetch(

`${API_URL}/api/admins`,

{

method:"POST",

headers,

body:JSON.stringify(form)

}

);




setForm({

name:"",
email:"",
password:""

});



loadAdmins();



}catch(error){

console.log(error);

}


};









// Delete admin

const deleteAdmin = async(
id:number
)=>{


try{


await fetch(

`${API_URL}/api/admins/${id}`,

{

method:"DELETE",

headers

}

);



loadAdmins();



}catch(error){

console.log(error);

}


};









return (

<div className="
min-h-screen
bg-slate-950
p-4
sm:p-6
md:p-8
text-white
">


<div className="mx-auto max-w-6xl">





<h1 className="
text-2xl
sm:text-3xl
font-semibold
">

Manage Admins

</h1>



<p className="
mt-2
text-slate-400
">

Add and manage your team administrators.

</p>









{/* Add Admin Form */}


<div className="
mt-8
rounded-xl
border
border-slate-800
bg-slate-900
p-5
sm:p-6
">



<h2 className="
text-xl
font-semibold
mb-5
">

Add New Admin

</h2>





<form

onSubmit={createAdmin}

className="space-y-4"

>



<input

className="
w-full
rounded-lg
border
border-slate-700
bg-slate-800
p-3
"

placeholder="Admin name"

value={form.name}

onChange={(e)=>

setForm({

...form,

name:e.target.value

})

}

/>







<input

type="email"

className="
w-full
rounded-lg
border
border-slate-700
bg-slate-800
p-3
"

placeholder="Email"

value={form.email}

onChange={(e)=>

setForm({

...form,

email:e.target.value

})

}

/>








<input

type="password"

className="
w-full
rounded-lg
border
border-slate-700
bg-slate-800
p-3
"

placeholder="Password"

value={form.password}

onChange={(e)=>

setForm({

...form,

password:e.target.value

})

}

/>








<button

className="
rounded-lg
bg-white
px-5
py-3
text-black
hover:bg-slate-200
"

>

Create Admin

</button>






</form>




</div>









{/* Admin List */}


<div className="mt-10">


<h2 className="
text-xl
font-semibold
mb-5
">

Existing Admins

</h2>






<div className="
grid
gap-4
md:grid-cols-2
">





{

admins.map(admin=>(


<div

key={admin.id}

className="
rounded-xl
border
border-slate-800
bg-slate-900
p-5
"

>



<div className="
flex
flex-col
sm:flex-row
sm:items-center
sm:justify-between
gap-4
">



<div>


<h3 className="
font-semibold
text-lg
">

{admin.name}

</h3>



<p className="
text-sm
text-slate-400
break-all
">

{admin.email}

</p>




<p className="
mt-2
text-xs
text-slate-500
">

Joined:

{" "}

{new Date(admin.createdAt).toLocaleDateString()}

</p>


</div>







<button

onClick={()=>deleteAdmin(admin.id)}

className="
rounded-lg
bg-red-600
px-4
py-2
hover:bg-red-700
w-full
sm:w-auto
"

>

Delete

</button>




</div>




</div>


))


}






</div>




</div>







</div>

</div>


);


}