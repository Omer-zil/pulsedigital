import prisma from "../src/config/prisma.js";


async function main(){

await prisma.testimonial.createMany({

data:[

{
quote:
"We hired Pulse to redo our site and take over our social. Six months in, we're getting inbound leads from people who cite the blog. That never happened before.",

author:"Maya R.",

role:"Founder, Northwind Studio"
},


{
quote:
"I've worked with three agencies. Pulse is the only one where I actually talk to the person doing the work. Everything ships faster and looks better.",

author:"Diego P.",

role:"Head of Growth, Alpine Co."
},


{
quote:
"They treat our brand like it's theirs. Our feed finally looks like it belongs to a real company — not a spreadsheet of stock photos.",

author:"Lena K.",

role:"Owner, Kestrel & Co."
}

]

});


}


main()
.then(()=>{
console.log("Testimonials created");
})
.catch(console.error);