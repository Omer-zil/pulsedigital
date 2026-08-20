import { useState } from "react";
import { API_URL } from "@/config";


export default function TestimonialForm(){


const [form,setForm]=useState({

author:"",
role:"",
quote:""

});


const [message,setMessage]=useState("");





const submit = async(e:React.FormEvent)=>{


e.preventDefault();



try{


const res = await fetch(

`${API_URL}/api/testimonials`,

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(form)

}

);



const data = await res.json();



if(res.ok){


setMessage(
"Thank you! Your review is waiting for approval."
);


setForm({

author:"",
role:"",
quote:""

});


}else{


setMessage(data.message);


}



}catch(error){


setMessage(
"Something went wrong."
);


}



};








return (

<form

onSubmit={submit}

className="mt-8 rounded-2xl border border-border bg-white p-6 space-y-4"

>


<h3 className="text-xl font-semibold">

Share your experience

</h3>



<input

className="w-full rounded-xl border p-3"

placeholder="Your name"

value={form.author}

onChange={(e)=>
setForm({
...form,
author:e.target.value
})
}

/>




<input

className="w-full rounded-xl border p-3"

placeholder="Role / Business"

value={form.role}

onChange={(e)=>
setForm({
...form,
role:e.target.value
})
}

/>






<textarea

className="w-full rounded-xl border p-3"

rows={4}

placeholder="Your review"

value={form.quote}

onChange={(e)=>
setForm({
...form,
quote:e.target.value
})
}

/>







<button

className="rounded-full bg-black px-6 py-3 text-white"

>

Submit Review

</button>





{
message &&

<p className="text-sm">

{message}

</p>

}



</form>

);


}