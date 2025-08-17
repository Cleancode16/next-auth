import mongoose from 'mongoose';
import { unique } from 'next/dist/build/utils';
const users=new mongoose.Schema({
  username:{
    type:String,
    required:[true,"please provide username"],
    unique:true
  },email:{
    type:String,
    required:true,
    unique:true
  },password:{
    type:String,
    required:true
  },
  isVerified:{
    type:Boolean,
    default:false
  },isAdmin:{
    type:Boolean,
    default:false
  },
  forgotPasswordToken:String,
  forgotPasswordTokenExpiry:Date,
  verifyToken:String,
  verifyTokenExpiry:Date
})
//nextjs is an edge time framework
export const userModel = mongoose.models.users || mongoose.model('users', users);
