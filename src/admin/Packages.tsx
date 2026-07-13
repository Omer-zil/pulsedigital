import { useEffect, useState } from "react";


type Package = {
  id: number;
  name: string;
  tagline: string;
  bestFor: string;
  features: string[];
  highlight: boolean;
};



export default function Packages() {


  const [packages, setPackages] = useState<Package[]>([]);

  const [editingId, setEditingId] = useState<number | null>(null);



  const [form, setForm] = useState({

    name: "",
    tagline: "",
    bestFor: "",
    features: "",
    highlight: false,

  });



  const token = localStorage.getItem("token");



  const headers = {

    Authorization: `Bearer ${token}`,

    "Content-Type": "application/json",

  };






  const loadPackages = async () => {

    try {

      const res = await fetch(
        "http://localhost:5000/api/packages",
        {
          headers,
        }
      );


      const data = await res.json();


      setPackages(data);


    } catch (error) {

      console.error(error);

    }

  };







  useEffect(() => {

    loadPackages();

  }, []);








  const savePackage = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();



    try {


      const url = editingId

        ? `http://localhost:5000/api/packages/${editingId}`

        : "http://localhost:5000/api/packages";





      await fetch(url, {

        method: editingId ? "PATCH" : "POST",

        headers,


        body: JSON.stringify({

          name: form.name,

          tagline: form.tagline,

          bestFor: form.bestFor,

          features: form.features
            .split(",")
            .map(item => item.trim()),

          highlight: form.highlight,

        }),

      });





      setEditingId(null);


      setForm({

        name: "",
        tagline: "",
        bestFor: "",
        features: "",
        highlight: false,

      });



      loadPackages();



    } catch (error) {

      console.error(error);

    }

  };








  const editPackage = (pkg: Package) => {


    setEditingId(pkg.id);



    setForm({

      name: pkg.name,

      tagline: pkg.tagline,

      bestFor: pkg.bestFor,

      features: pkg.features.join(", "),

      highlight: pkg.highlight,

    });


  };









  const deletePackage = async (
    id:number
  ) => {


    try {


      await fetch(

        `http://localhost:5000/api/packages/${id}`,

        {

          method:"DELETE",

          headers,

        }

      );



      loadPackages();



    } catch(error){

      console.error(error);

    }

  };









  return (

    <div className="min-h-screen bg-slate-950 p-4 sm:p-8 text-white">


      <div className="mx-auto max-w-6xl">


        <h1 className="text-2xl sm:text-3xl font-semibold text-white">
          Manage Packages
        </h1>


        <p className="mt-2 text-sm sm:text-base text-slate-400">
          Add, edit, and remove website packages.
        </p>








        {/* FORM */}

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-6">


          <h2 className="mb-5 text-xl font-semibold text-white">

            {editingId
              ? "Edit Package"
              : "Add Package"}

          </h2>




          <form
            onSubmit={savePackage}
            className="space-y-4"
          >



            <input

              className="w-full rounded border border-slate-700 bg-slate-800 p-3"

              placeholder="Package name"

              value={form.name}

              onChange={(e)=>
                setForm({
                  ...form,
                  name:e.target.value
                })
              }

            />





            <input

              className="w-full rounded border border-slate-700 bg-slate-800 p-3"

              placeholder="Tagline"

              value={form.tagline}

              onChange={(e)=>
                setForm({
                  ...form,
                  tagline:e.target.value
                })
              }

            />







            <input

              className="w-full rounded border border-slate-700 bg-slate-800 p-3"

              placeholder="Best for"

              value={form.bestFor}

              onChange={(e)=>
                setForm({
                  ...form,
                  bestFor:e.target.value
                })
              }

            />







            <input

              className="w-full rounded border border-slate-700 bg-slate-800 p-3"

              placeholder="Features separated by comma"

              value={form.features}

              onChange={(e)=>
                setForm({
                  ...form,
                  features:e.target.value
                })
              }

            />







            <label className="flex items-center gap-2">

              <input

                type="checkbox"

                checked={form.highlight}

                onChange={(e)=>
                  setForm({
                    ...form,
                    highlight:e.target.checked
                  })
                }

              />


              Most Popular


            </label>








            <button

              className="w-full sm:w-auto rounded bg-white px-5 py-3 text-black"

            >

              {editingId
                ? "Update Package"
                : "Create Package"}

            </button>




          </form>


        </div>









        {/* PACKAGES LIST */}


        <div className="mt-10 space-y-5">


          <h2 className="text-xl font-semibold text-white">
            Existing Packages
          </h2>






          {
            packages.map(pkg => (


              <div

                key={pkg.id}

                className="rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-6"

              >





                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">



                  <div className="min-w-0">


                    <h3 className="text-xl font-semibold text-white break-words">

                      {pkg.name}

                    </h3>



                    <p className="text-slate-400 break-words">

                      {pkg.tagline}

                    </p>


                  </div>









                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">



                    <button

                      onClick={() =>
                        editPackage(pkg)
                      }

                      className="
                      w-full
                      sm:w-auto
                      rounded
                      bg-blue-600
                      px-4
                      py-2
                      text-sm
                      hover:bg-blue-700
                      transition
                      "

                    >

                      Edit

                    </button>









                    <button

                      onClick={() =>
                        deletePackage(pkg.id)
                      }

                      className="
                      w-full
                      sm:w-auto
                      rounded
                      bg-red-600
                      px-4
                      py-2
                      text-sm
                      hover:bg-red-700
                      transition
                      "

                    >

                      Delete

                    </button>



                  </div>




                </div>









                <p className="mt-4 break-words">

                  Best for: {pkg.bestFor}

                </p>








                <ul className="mt-3 ml-5 list-disc text-slate-300">


                  {
                    pkg.features.map(
                      (feature,index)=>(

                        <li
                          key={index}
                          className="break-words"
                        >
                          {feature}
                        </li>

                      )
                    )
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