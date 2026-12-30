import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true, maxlength: 120 },
  course: { type: String, required: true, trim: true, maxlength: 80 },
  year: { type: Number, required: true, min: 1, max: 6 },
  phone: { type: String, trim: true, default: "", maxlength: 20 }
}, { timestamps: true });

export default mongoose.model("Student", studentSchema);
