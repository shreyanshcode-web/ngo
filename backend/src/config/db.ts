import mongoose from 'mongoose'

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hopeharbor_ngo')
    console.log(`MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    console.warn(`MongoDB Connection Warning: Local or Atlas database not reachable. Running in standalone fallback mode.`)
  }
}
