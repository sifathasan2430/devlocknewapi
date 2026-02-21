import mongoose from "mongoose"

type IsConnected={
    isConnected?:number
}
const isConnectedObj:IsConnected={}

export default async function dbConnect():Promise<void> {
    if (isConnectedObj.isConnected){
        console.log("already connected")
        return 
    }
    try {
       const db=await mongoose.connect(process.env.MONGODB_URL as string)
       isConnectedObj.isConnected=db.connections[0].readyState
       console.log("connected to database successfully")
    } catch (error) {
        if(error instanceof Error){
            console.log(error.message)
            process.exit(1)
        }
    }
}