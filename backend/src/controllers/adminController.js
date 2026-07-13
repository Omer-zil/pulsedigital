import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";




// Get all admins

export const getAdmins = async(req,res)=>{

try{


const admins = await prisma.admin.findMany({

select:{
id:true,
name:true,
email:true,
createdAt:true
},

orderBy:{
createdAt:"desc"
}

});


res.json(admins);



}catch(error){

console.log(error);


res.status(500).json({

message:error.message

});


}

};









// Create Admin

export const createAdmin = async(req,res)=>{


try{


const {
name,
email,
password
}=req.body;




if(!name || !email || !password){

return res.status(400).json({

message:"All fields are required"

});

}






const existingAdmin =
await prisma.admin.findUnique({

where:{
email
}

});





if(existingAdmin){

return res.status(400).json({

message:"Admin already exists"

});

}






const hashedPassword =
await bcrypt.hash(password,10);







const admin =
await prisma.admin.create({

data:{


name,

email,

password:hashedPassword


}

});







res.status(201).json({

message:"Admin created successfully",

admin:{

id:admin.id,

name:admin.name,

email:admin.email

}

});






}catch(error){


console.log(error);


res.status(500).json({

message:error.message

});


}



};









// Delete Admin

export const deleteAdmin = async(req,res)=>{


try{


const id =
Number(req.params.id);





const admin =
await prisma.admin.findUnique({

where:{
id
}

});




if(!admin){

return res.status(404).json({

message:"Admin not found"

});

}







await prisma.admin.delete({

where:{
id
}

});







res.json({

message:"Admin deleted successfully"

});




}catch(error){


console.log(error);


res.status(500).json({

message:error.message

});


}



};