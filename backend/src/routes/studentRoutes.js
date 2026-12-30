import { Router } from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = Router();

function validateStudent(body) {
  const { name, email, course, year, phone = "" } = body;
  if (![name, email, course, year].every((value) => value !== undefined && value !== null && String(value).trim() !== "")) {
    return "Name, email, course and year are required.";
  }
  if (String(name).trim().length < 2) return "Name must contain at least 2 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) return "Enter a valid email address.";
  if (!Number.isInteger(Number(year)) || Number(year) < 1 || Number(year) > 6) return "Year must be an integer from 1 to 6.";
  if (String(phone).length > 20) return "Phone number must be 20 characters or fewer.";
  return null;
}

// READ all students; optional ?search= term
router.get("/", async (req, res, next) => {
  try {
    const search = String(req.query.search || "").trim();
    const filter = search ? {
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { course: { $regex: search, $options: "i" } }
      ]
    } : {};
    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) { next(error); }
});

// CREATE
router.post("/", async (req, res, next) => {
  try {
    const validationError = validateStudent(req.body);
    if (validationError) return res.status(400).json({ message: validationError });
    const student = await Student.create({
      name: req.body.name, email: req.body.email, course: req.body.course,
      year: Number(req.body.year), phone: req.body.phone || ""
    });
    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A student with this email already exists." });
    next(error);
  }
});

// UPDATE
router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid student ID." });
    const validationError = validateStudent(req.body);
    if (validationError) return res.status(400).json({ message: validationError });
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name, email: req.body.email, course: req.body.course, year: Number(req.body.year), phone: req.body.phone || "" },
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ message: "Student not found." });
    res.json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A student with this email already exists." });
    next(error);
  }
});

// DELETE
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid student ID." });
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found." });
    res.json({ message: "Student deleted successfully." });
  } catch (error) { next(error); }
});

export default router;
