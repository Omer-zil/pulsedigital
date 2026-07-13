import prisma from "../config/prisma.js";



// Get testimonials
export const getTestimonials = async(req,res)=>{

try{


const testimonials =
await prisma.testimonial.findMany({

orderBy:{
createdAt:"desc"
}

});


res.json(testimonials);



}catch(error){


console.log(error);


res.status(500).json({

message:error.message

});


}

};







// Public submit testimonial
export const createTestimonial = async(req,res)=>{


try{


const testimonial =
await prisma.testimonial.create({

data:{


quote:req.body.quote,

author:req.body.author,

role:req.body.role,


// waiting for admin approval
approved:false


}


});



res.status(201).json({

message:"Review submitted. Waiting for approval.",

testimonial

});



}catch(error){


console.log(error);


res.status(500).json({

message:error.message

});


}


};








// Admin approve / hide
export const updateTestimonial = async(req,res)=>{


try{


const testimonial =
await prisma.testimonial.update({


where:{

id:Number(req.params.id)

},


data:{


approved:req.body.approved


}


});



res.json({

message:"Testimonial updated",

testimonial

});



}catch(error){


console.log(error);


res.status(500).json({

message:error.message

});


}


};








// Admin delete
export const deleteTestimonial = async(req,res)=>{


try{


await prisma.testimonial.delete({


where:{

id:Number(req.params.id)

}


});



res.json({

message:"Testimonial deleted"

});



}catch(error){


console.log(error);


res.status(500).json({

message:error.message

});


}


};