import prisma from "../config/prisma.js";


// Create inquiry (Public Contact Form)
export const createInquiry = async (req, res) => {

  try {

  console.log("BODY FROM CONTROLLER:", req.body);

const inquiry = await prisma.inquiry.create({
  data: {
    name: req.body.name,
    email: req.body.email,
    business: req.body.business,
    service: req.body.service,
    message: req.body.message,
  },
});


    res.status(201).json({

      message: "Inquiry submitted successfully",

      inquiry,

    });


  } catch (error) {

    console.log("FULL ERROR:");
    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }

};




// Get all inquiries (Admin)
export const getInquiries = async (req, res) => {

  try {

    const inquiries = await prisma.inquiry.findMany({

      orderBy: {

        createdAt: "desc",

      },

    });


    res.json(inquiries);


  } catch (error) {

    console.error(error);


    res.status(500).json({

      message: error.message,

    });

  }

};




// Update inquiry status (Admin)
export const updateInquiry = async (req, res) => {

  try {

    const { status } = req.body;


    const inquiry = await prisma.inquiry.update({

      where: {

        id: Number(req.params.id),

      },

      data: {

        status,

      },

    });


    res.json(inquiry);


  } catch (error) {

    console.error(error);


    res.status(500).json({

      message: error.message,

    });

  }

};




// Delete inquiry (Admin)
export const deleteInquiry = async (req, res) => {

  try {


    await prisma.inquiry.delete({

      where: {

        id: Number(req.params.id),

      },

    });


    res.json({

      message: "Inquiry deleted successfully",

    });


  } catch (error) {

    console.error(error);


    res.status(500).json({

      message: error.message,

    });

  }

};