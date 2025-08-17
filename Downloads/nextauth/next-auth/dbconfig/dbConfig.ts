import mongoose from "mongoose";
export async function connect(){
try{
await mongoose.connect(process.env.MONGO_URL!)
const connection=mongoose.connection;
connection.on('connected',()=>{
  console.log("mongodb connecetd")
})
connection.on('error',(err)=>{
  console.log("MongoDb connection error,please make sure db is up and running",err);
  process.exit()
})
}catch(e){
  console.log('something went wrong in connecting to the db',e);
}

}