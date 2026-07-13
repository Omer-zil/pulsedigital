import { useEffect, useState } from "react";


type Service = {

  id:number;

  eyebrow:string;

  title:string;

  tagline:string;

  description:string;

  bullets:string[];

};



export default function Services(){


const [services,setServices]=useState<Service[]>([]);

const [editingId,setEditingId]=useState<number|null>(null);



const [form,setForm]=useState({

eyebrow:"",

title:"",

tagline:"",

description:"",

bullets:""

});




const loadServices = async()=>{

try{


const res = await fetch(
"http://localhost:5000/api/services"
);


const data = await res.json();


setServices(data);



}catch(error){

console.log(error);

}


};




useEffect(()=>{

loadServices();

},[]);






const saveService = async(e:React.FormEvent)=>{

e.preventDefault();



const url = editingId

? `http://localhost:5000/api/services/${editingId}`

: "http://localhost:5000/api/services";



await fetch(url,{

method:editingId ? "PATCH":"POST",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify({

eyebrow:form.eyebrow,

title:form.title,

tagline:form.tagline,

description:form.description,

bullets:
form.bullets
.split(",")
.map(item=>item.trim())


})

});



setEditingId(null);


setForm({

eyebrow:"",

title:"",

tagline:"",

description:"",

bullets:""

});



loadServices();


};







const editService=(service:Service)=>{


setEditingId(service.id);


setForm({

eyebrow:service.eyebrow,

title:service.title,

tagline:service.tagline,

description:service.description,

bullets:service.bullets.join(", ")

});


};







const deleteService=async(id:number)=>{


await fetch(

`http://localhost:5000/api/services/${id}`,

{

method:"DELETE"

}

);



loadServices();


};







return (

<div className="min-h-screen bg-slate-950 p-8 text-white">


<div className="mx-auto max-w-6xl">


<h1 className="text-3xl font-semibold text-white">

Manage Services

</h1>



<p className="mt-2 text-slate-400">

Add, edit and remove website services.

</p>





<form

onSubmit={saveService}

className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6 space-y-4"

>



<input

className="w-full rounded bg-slate-800 p-3"

placeholder="Eyebrow"

value={form.eyebrow}

onChange={(e)=>
setForm({...form,eyebrow:e.target.value})
}

/>



<input

className="w-full rounded bg-slate-800 p-3"

placeholder="Title"

value={form.title}

onChange={(e)=>
setForm({...form,title:e.target.value})
}

/>



<input

className="w-full rounded bg-slate-800 p-3"

placeholder="Tagline"

value={form.tagline}

onChange={(e)=>
setForm({...form,tagline:e.target.value})
}

/>



<textarea

className="w-full rounded bg-slate-800 p-3"

placeholder="Description"

value={form.description}

onChange={(e)=>
setForm({...form,description:e.target.value})
}

/>




<input

className="w-full rounded bg-slate-800 p-3"

placeholder="Bullets separated by comma"

value={form.bullets}

onChange={(e)=>
setForm({...form,bullets:e.target.value})
}

/>




<button className="rounded bg-white px-5 py-3 text-black">

{
editingId
?
"Update Service"
:
"Create Service"
}

</button>



</form>








<div className="mt-10 space-y-5">


<h2 className="text-xl font-semibold text-white">

Existing Services

</h2>




{
services.map(service=>(


<div

key={service.id}

className="rounded-xl border border-slate-800 bg-slate-900 p-6"

>



<div className="flex justify-between">


<div>


<h3 className="text-xl font-semibold text-blue-400">

{service.title}

</h3>


<p className="text-slate-400">

{service.tagline}

</p>


</div>



<div className="flex gap-3">


<button

onClick={()=>editService(service)}

className="rounded bg-blue-600 px-4 py-2"

>

Edit

</button>




<button

onClick={()=>deleteService(service.id)}

className="rounded bg-red-600 px-4 py-2"

>

Delete

</button>



</div>


</div>





<p className="mt-4">

{service.description}

</p>




<ul className="mt-3 list-disc ml-5 text-slate-300">


{
service.bullets.map((b,i)=>(

<li key={i}>
{b}
</li>

))
}


</ul>




</div>


))
}



</div>



</div>


</div>

);


}