import prisma from "../config/prisma.js";



// Create Service (Admin)
export const createService = async (req, res) => {

  try {


    const service = await prisma.service.create({

      data: {

        eyebrow: req.body.eyebrow,

        title: req.body.title,

        tagline: req.body.tagline,

        description: req.body.description,

        bullets: req.body.bullets,

      },

    });



    res.status(201).json({

      message: "Service created successfully",

      service,

    });



  } catch (error) {


    console.log(error);


    res.status(500).json({

      message: error.message,

    });


  }

};







// Get All Services (Public + Admin)
export const getServices = async (req, res) => {

  try {


    const services = await prisma.service.findMany({

      orderBy: {

        createdAt: "desc",

      },

    });



    res.json(services);



  } catch (error) {


    console.log(error);


    res.status(500).json({

      message: error.message,

    });


  }

};







// Update Service (Admin)
export const updateService = async (req, res) => {

  try {


    const service = await prisma.service.update({

      where: {

        id: Number(req.params.id),

      },


      data: {

        eyebrow: req.body.eyebrow,

        title: req.body.title,

        tagline: req.body.tagline,

        description: req.body.description,

        bullets: req.body.bullets,

      },


    });



    res.json({

      message: "Service updated successfully",

      service,

    });



  } catch (error) {


    console.log(error);


    res.status(500).json({

      message: error.message,

    });


  }

};







// Delete Service (Admin)
export const deleteService = async (req, res) => {

  try {


    await prisma.service.delete({

      where: {

        id: Number(req.params.id),

      },

    });



    res.json({

      message: "Service deleted successfully",

    });



  } catch (error) {


    console.log(error);


    res.status(500).json({

      message: error.message,

    });


  }

};