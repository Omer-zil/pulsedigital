import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";




// Temporary Admin Register
// Later this will be replaced by Dashboard Add Admin

export const register = async(req,res)=>{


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









// Admin Login

export const login = async(req,res)=>{


try{


const {
email,
password
}=req.body;





if(!email || !password){

return res.status(400).json({

message:"Email and password required"

});

}







const admin =
await prisma.admin.findUnique({

where:{
email
}

});







if(!admin){

return res.status(404).json({

message:"Admin not found"

});

}








const validPassword =
await bcrypt.compare(

password,

admin.password

);







if(!validPassword){


return res.status(401).json({

message:"Invalid password"

});


}









const token =
jwt.sign(


{

id:admin.id,

email:admin.email,

role:"ADMIN"


},



process.env.JWT_SECRET,



{

expiresIn:"1d"

}



);








res.json({

message:"Login successful",


token,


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