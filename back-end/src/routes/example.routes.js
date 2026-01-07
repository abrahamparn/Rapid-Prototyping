import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// GET all examples
router.get("/", async (req, res) => {
  try {
    const examples = await prisma.example.findMany();
    res.json(examples);
  } catch (error) {
    console.error("❌ GET /examples error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// GET single example by ID
router.get("/:id", async (req, res) => {
  try {
    const example = await prisma.example.findUnique({
      where: { id: req.params.id },
    });
    if (!example) {
      return res.status(404).json({ error: "Not found" });
    }
    res.json(example);
  } catch (error) {
    console.error("❌ GET /examples/:id error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// POST create example
router.post("/", async (req, res) => {
  try {
    console.log("📥 Creating example:", req.body);
    const example = await prisma.example.create({
      data: req.body,
    });
    res.status(201).json(example);
  } catch (error) {
    console.error("❌ POST /examples error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// PUT update example
router.put("/:id", async (req, res) => {
  try {
    console.log("📝 Updating example:", req.params.id, req.body);
    const example = await prisma.example.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(example);
  } catch (error) {
    console.error("❌ PUT /examples/:id error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// DELETE example
router.delete("/:id", async (req, res) => {
  try {
    console.log("🗑️ Deleting example:", req.params.id);
    await prisma.example.delete({
      where: { id: req.params.id },
    });
    res.status(204).send();
  } catch (error) {
    console.error("❌ DELETE /examples/:id error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;
