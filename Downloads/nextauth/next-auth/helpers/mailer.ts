import { userModel } from '@/models/userModel';
import nodemailer from 'nodemailer'
import bcrypt from 'bcryptjs'
export const sendEmail=async({email,emailType,userId}:any)=>{
  try{
    const hashedToken=await bcrypt.hash(userId.toString(),10);
    if(emailType==="VERIFY"){
      await userModel.findByIdAndUpdate(userId,{
        verifyToken:hashedToken,
        verifyTokenExpiry:Date.now()+3600000
      })
    }else if(emailType==="RESET"){
       await userModel.findByIdAndUpdate(userId,{
        forgotPasswordToken:hashedToken,
        forgotPasswordTokenExpiry:Date.now()+3600000
      })
    }
//TODO:configure mail for uasge
var transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: "0b86ea71aae4be",//keep it environment variables
    pass: "****4457"//keep it environment variables
  }
});

const mailOptions={
  from: 'devasanibharath6@gmail.com',
    to: email,
    subject: emailType==='VERIFY'?"Verify Your Email":"reset Your password",
    html: `<p>CLICK <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">Here</a> to ${emailType==="VERIFY"?"reset your password":"reset Your Password"} or copy and paste the link below in your 
    <br>
    ${process.env.DOMAIN}/verifyemail?token=${hashedToken}</p>`, 
}
const mailResponse=await transport.sendMail(mailOptions);
return mailResponse
  }catch(e:any){
throw new Error(e.message)
  }
}