import prisma from "../config/prisma.js";



// GET ALL PACKAGES

export const getPackages = async (req, res) => {

  try {

    const packages = await prisma.package.findMany({

      orderBy:{
        createdAt:"desc"
      }

    });


    res.json(packages);


  } catch(error) {

    res.status(500).json({
      message:error.message
    });

  }

};






// CREATE PACKAGE

export const createPackage = async (req, res) => {

  try {


    const pkg = await prisma.package.create({

      data:req.body

    });



    res.status(201).json({

      message:"Package created successfully",

      package:pkg

    });



  } catch(error) {


    res.status(500).json({

      message:error.message

    });


  }

};








// UPDATE PACKAGE

export const updatePackage = async (req, res) => {

  try {


    const pkg = await prisma.package.update({

      where:{
        id:Number(req.params.id)
      },


      data:req.body

    });



    res.json({

      message:"Package updated successfully",

      package:pkg

    });



  } catch(error) {


    res.status(500).json({

      message:error.message

    });


  }

};









// DELETE PACKAGE

export const deletePackage = async (req, res) => {

  try {


    await prisma.package.delete({

      where:{
        id:Number(req.params.id)
      }

    });



    res.json({

      message:"Package deleted successfully"

    });



  } catch(error) {


    res.status(500).json({

      message:error.message

    });


  }

};