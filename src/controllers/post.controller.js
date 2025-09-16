const postModel = require("../models/post.model");
const { generateCaption } = require("../service/ai.service");
const uploadFile = require("../service/storage.service");
const { v4: uuidv4 } = require("uuid");

async function createPostController(req, res) {
  try {
    const file = req.file; // response store in file.buffer
    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Convert to base64 for Gemini
    const base64Image = Buffer.from(file.buffer).toString("base64");
    const caption = await generateCaption(base64Image);

    // Upload image to ImageKit
    const result = await uploadFile(file.buffer, `${uuidv4()}`);

    const post = await postModel.create({
      image: result.url,
      caption: caption,
      user: req.user._id, // Assuming userId is set in req by some auth middleware
    })
    res.status(201).json({
      message: "Post created successfully",
      post
    })

  } catch (err) {
    console.error("Error creating post:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

module.exports = { createPostController };
