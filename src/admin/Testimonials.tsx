import { useEffect, useState } from "react";
import { API_URL } from "@/config";

type Testimonial = {
  id:number;
  quote:string;
  author:string;
  role:string;
  approved:boolean;
};



export default function Testimonials(){


const [testimonials,setTestimonials]=useState<Testimonial[]>([]);



const loadTestimonials = async()=>{


try{


const res = await fetch(
  `${API_URL}/api/testimonials`
);


const data = await res.json();


setTestimonials(data);



}catch(error){

console.log(error);

}


};





useEffect(()=>{

loadTestimonials();

},[]);







const toggleApproval = async(
id:number,
approved:boolean
)=>{


await fetch(

`${API_URL}/api/testimonials/${id}`,

{

method:"PATCH",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

approved:!approved

})

}

);



loadTestimonials();


};









const deleteTestimonial = async(id:number)=>{


await fetch(

`${API_URL}/api/testimonials/${id}`,

{

method:"DELETE"

}

);



loadTestimonials();


};







return (

<div className="min-h-screen bg-slate-950 p-8 text-white">


<div className="mx-auto max-w-6xl">


<h1 className="text-3xl font-semibold">

Manage Testimonials

</h1>


<p className="mt-2 text-slate-400">

Approve customer reviews before they appear publicly.

</p>





<div className="mt-10 space-y-5">


{

testimonials.map((t)=>(


<div

key={t.id}

className="rounded-xl border border-slate-800 bg-slate-900 p-6"

>


<p className="text-lg">

"{t.quote}"

</p>



<p className="mt-4 font-semibold">

{t.author}

</p>



<p className="text-slate-400">

{t.role}

</p>






<div className="mt-5 flex gap-3">


<button

onClick={()=>toggleApproval(
t.id,
t.approved
)}

className={`rounded px-4 py-2 ${
t.approved
?
"bg-yellow-600"
:
"bg-green-600"
}`}

>

{

t.approved
?
"Hide"
:
"Approve"

}


</button>






<button

onClick={()=>deleteTestimonial(t.id)}

className="rounded bg-red-600 px-4 py-2"

>

Delete

</button>


</div>







<div className="mt-3 text-sm">


Status:


<span

className={
t.approved
?
"text-green-400 ml-2"
:
"text-orange-400 ml-2"
}

>


{

t.approved
?
"Visible"
:
"Pending Approval"

}


</span>


</div>



</div>


))


}


</div>




</div>


</div>

);


}