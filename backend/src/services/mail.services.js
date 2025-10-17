const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:"kaif8763@gmail.com",
        pass:"euvbxhxidixjjznv",
    }
})

const sendMail = async (to , subject , html)=>{
   let newMail ={
    to,
    subject,
    html
   }
   return await transporter.sendMail(newMail)
}

module.exports = sendMail;