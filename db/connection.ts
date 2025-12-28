import { Db, MongoClient } from "mongodb"

let mongoClient:MongoClient;
let db:Db

export const connectMongoDB=async()=>{
   if(db){
       return db
   }


   const uri=process.env.MONGO_URI!
   try {
      mongoClient= new MongoClient(uri)
      await mongoClient.connect()
      .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error", err));
      db=mongoClient.db("mult-ai-agent")
      console.log("MONGODB was connected successfully")
      return db
   } catch (error) {
      console.log("MONGDB connection error", error)
      throw error
   }
}


export const getDB=async()=>{
   if(!db){
      await connectMongoDB()
   }
   return db
}


export const closeMongoDb=async()=>{
   if(mongoClient){
      await mongoClient.close()
   }
}