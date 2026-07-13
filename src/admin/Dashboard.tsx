import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";


export default function Dashboard() {


  const [stats, setStats] = useState({
    inquiries: 0,
    packages: 0,
    services: 0,
    admins: 0,
  });



  const [inquiries, setInquiries] = useState<any[]>([]);



  const token = localStorage.getItem("token");



  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };







  const loadDashboard = async () => {


    try {


      const [
        inquiriesRes,
        packagesRes,
        servicesRes,
        adminsRes

      ] = await Promise.all([


        fetch(
          "http://localhost:5000/api/inquiries",
          {
            headers,
          }
        ),


        fetch(
          "http://localhost:5000/api/packages",
          {
            headers,
          }
        ),


        fetch(
          "http://localhost:5000/api/services",
          {
            headers,
          }
        ),


        fetch(
          "http://localhost:5000/api/admins",
          {
            headers,
          }
        ),


      ]);





      const inquiryData = await inquiriesRes.json();

      const packageData = await packagesRes.json();

      const serviceData = await servicesRes.json();

      const adminData = await adminsRes.json();







      setInquiries(

        Array.isArray(inquiryData)
        ?
        inquiryData
        :
        []

      );






      setStats({

        inquiries:
        Array.isArray(inquiryData)
        ?
        inquiryData.length
        :
        0,



        packages:
        Array.isArray(packageData)
        ?
        packageData.length
        :
        0,



        services:
        Array.isArray(serviceData)
        ?
        serviceData.length
        :
        0,



        admins:
        Array.isArray(adminData)
        ?
        adminData.length
        :
        0,


      });





    }catch(error){


      console.error(
        "Dashboard loading error:",
        error
      );


    }


  };







  useEffect(()=>{

    loadDashboard();

  },[]);









  const updateStatus = async(
    id:number,
    status:string
  )=>{


    try{


      await fetch(

        `http://localhost:5000/api/inquiries/${id}`,

        {

          method:"PATCH",

          headers,

          body:JSON.stringify({
            status
          })

        }

      );




      setInquiries(prev =>

        prev.map(item =>

          item.id === id

          ?

          {
            ...item,
            status
          }

          :

          item

        )

      );



    }catch(error){


      console.error(
        "Update status error:",
        error
      );


    }


  };









  const deleteInquiry = async(
    id:number
  )=>{


    try{


      await fetch(

        `http://localhost:5000/api/inquiries/${id}`,

        {

          method:"DELETE",

          headers,

        }

      );




      setInquiries(prev =>

        prev.filter(
          item => item.id !== id
        )

      );




      setStats(prev=>({

        ...prev,

        inquiries:
        prev.inquiries - 1

      }));




    }catch(error){


      console.error(
        "Delete inquiry error:",
        error
      );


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

Dashboard

</h1>



<p className="
mt-2
text-sm
sm:text-base
text-slate-400
">

Overview of inquiries, packages, services and admins.

</p>








{/* Statistics */}


<div className="
mt-6
grid
gap-4
sm:grid-cols-2
lg:grid-cols-3
">






<div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

<p className="text-sm text-slate-400">
New Inquiries
</p>


<p className="mt-2 text-3xl font-semibold">
{stats.inquiries}
</p>


</div>






<div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

<p className="text-sm text-slate-400">
Packages
</p>


<p className="mt-2 text-3xl font-semibold">
{stats.packages}
</p>


</div>







<div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

<p className="text-sm text-slate-400">
Services
</p>


<p className="mt-2 text-3xl font-semibold">
{stats.services}
</p>


</div>








<div className="rounded-xl border border-slate-800 bg-slate-900 p-5">


<p className="text-sm text-slate-400">
Admins
</p>


<p className="mt-2 text-3xl font-semibold">
{stats.admins}
</p>




<Link

to="/admin/admins"

className="
inline-block
mt-4
rounded-lg
bg-blue-600
px-4
py-2
text-sm
hover:bg-blue-700
"

>

Manage Admins

</Link>



</div>







</div>









{/* Inquiries */}


<div className="
mt-8
rounded-xl
border
border-slate-800
bg-slate-900
p-4
sm:p-6
">


<h2 className="
text-lg
sm:text-xl
font-semibold
mb-5
">

Recent Inquiries

</h2>





<div className="space-y-5">





{
inquiries.length === 0 &&

<p className="text-slate-400">
No inquiries found.
</p>

}





{
inquiries.map(item=>(


<div

key={item.id}

className="
rounded-lg
border
border-slate-800
p-4
sm:p-5
"


>



<div className="
flex
flex-col
gap-4
sm:flex-row
sm:justify-between
">



<div>


<h3 className="font-semibold">

{item.name}

</h3>



<p className="text-sm text-slate-400">
{item.email}
</p>



<p className="text-sm text-slate-400">
{item.business}
</p>


</div>






<select

value={item.status}

onChange={(e)=>
updateStatus(
item.id,
e.target.value
)
}

className="
rounded
bg-slate-800
border
border-slate-700
px-3
py-2
"

>


<option>
Pending
</option>

<option>
Contacted
</option>

<option>
Completed
</option>

<option>
Rejected
</option>


</select>




</div>





<p className="
mt-4
text-slate-300
">

{item.message}

</p>



<p className="
mt-2
text-sm
text-slate-400
">

Service: {item.service}

</p>





<button

onClick={()=>
deleteInquiry(item.id)
}


className="
mt-4
rounded-lg
bg-red-600
px-4
py-2
hover:bg-red-700
"


>

Delete

</button>





</div>


))


}





</div>



</div>






</div>


</div>


);


}