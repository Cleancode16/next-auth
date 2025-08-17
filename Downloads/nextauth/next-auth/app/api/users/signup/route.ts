import {connect} from '@/dbconfig/dbConfig'  
import {userModel} from '@/models/userModel'
import { NextRequest,NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { sendEmail } from '@/helpers/mailer'

export async function POST(request:NextRequest){
  await connect();

  try{
  const reqBody=await request.json();
  const {username,email,password}=reqBody;  
  //validation
  console.log(reqBody);
 const user=await userModel.findOne({email});
 if(user){
  return NextResponse.json({error:"user already exists with the given email"},{status:400})
 }
//  const hashedPassword=await bcrypt.hash(password,6);
const salt=await bcrypt.genSalt(10);
const hashedPassword=await bcrypt.hash(password,salt);
const newUser=new userModel({
  username:username,email:email,password:hashedPassword
})
const savedUser=await newUser.save();
console.log(savedUser);

//send verification email
await sendEmail({email,emailType:"VERIFY",userId:savedUser._id});
return NextResponse.json({
  message:"user registered successfully",
  success:true,
  savedUser
})
}catch(error:any){
return NextResponse.json({
  error:error.message
},{status:500})
}
}
