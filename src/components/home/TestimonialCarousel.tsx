import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Plus,
  X
} from "lucide-react";

import { SectionHeading } from "@/components/ui-brand/SectionHeading";
import { Reveal } from "@/components/ui-brand/Reveal";

import TestimonialForm from "./TestimonialForm";
import { API_URL } from "@/config";



type Testimonial = {
  id:number;
  quote:string;
  author:string;
  role:string;
  approved:boolean;
};





export function TestimonialCarousel(){


const [testimonials,setTestimonials] =
useState<Testimonial[]>([]);


const [i,setI] = useState(0);


const [showForm,setShowForm] =
useState(false);





const loadTestimonials = async()=>{


try{


const response = await fetch(
  `${API_URL}/api/testimonials`
);



const data = await response.json();



const approved =
data.filter(
(item:Testimonial)=>item.approved
);



setTestimonials(approved);



}catch(error){

console.error(
"Failed to fetch testimonials:",
error
);


}


};






useEffect(()=>{

loadTestimonials();

},[]);







useEffect(()=>{


if(i >= testimonials.length){

setI(0);

}


},[testimonials,i]);









const go = (direction:number)=>{


setI(

(prev)=>

(prev + direction + testimonials.length)
%
testimonials.length

);


};






return (

<section className="py-16 sm:py-24 md:py-32 bg-[color:var(--surface)]">


<div className="container-page">





<Reveal>

<SectionHeading

eyebrow="Testimonials"

title="What partners say."

align="center"

/>

</Reveal>









{
testimonials.length > 0 &&

<>


<div className="mt-16 max-w-3xl mx-auto">





<div className="relative rounded-2xl border border-border bg-white p-6 sm:p-10 md:p-14 shadow-[0_20px_60px_-30px_rgba(20,20,60,0.2)]">





<Quote

size={32}

className="absolute top-6 left-6"

style={{
color:"var(--color-primary)"
}}

/>






<AnimatePresence mode="wait">


<motion.div

key={i}

initial={{
opacity:0,
y:12
}}

animate={{
opacity:1,
y:0
}}

exit={{
opacity:0,
y:-12
}}

transition={{
duration:0.35
}}

>




<p className="text-lg sm:text-xl md:text-2xl leading-relaxed text-[color:var(--ink)]">

{testimonials[i].quote}

</p>






<p className="mt-6 font-semibold">

{testimonials[i].author}

</p>





<p className="text-sm text-[color:var(--ink-soft)]">

{testimonials[i].role}

</p>




</motion.div>


</AnimatePresence>



</div>









<div className="mt-4 sm:mt-6 flex items-center justify-center gap-2 sm:gap-3">





<button

onClick={()=>go(-1)}

className="h-10 w-10 sm:h-11 sm:w-11 rounded-full border border-border flex items-center justify-center hover:border-[color:var(--ink)] transition-colors bg-white"

>

<ChevronLeft size={18}/>

</button>








<div className="flex gap-1.5">


{

testimonials.map((_,k)=>(


<button

key={k}

onClick={()=>setI(k)}

className={`h-1.5 rounded-full transition-all ${
k===i
?
"w-6 bg-[color:var(--ink)]"
:
"w-1.5 bg-[color:var(--border)]"
}`}

/>


))

}


</div>







<button

onClick={()=>go(1)}

className="h-11 w-11 rounded-full border border-border flex items-center justify-center hover:border-[color:var(--ink)] transition-colors bg-white"

>

<ChevronRight size={18}/>

</button>





</div>






</div>


</>

}









{/* Add review button */}


<div className="mt-8 flex justify-center">


<button

onClick={()=>setShowForm(!showForm)}

className="h-12 w-12 rounded-full border border-border bg-white flex items-center justify-center hover:scale-105 transition"

aria-label="Add testimonial"

>


{

showForm

?

<X size={22}/>

:

<Plus size={22}/>

}


</button>



</div>












{

showForm &&

<div className="max-w-3xl mx-auto">


<TestimonialForm/>


</div>


}







</div>


</section>

);


}