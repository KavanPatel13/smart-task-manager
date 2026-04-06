const Note = require("../models/Note");

const getNotes = async (req, res, next) => {
  try {
    const { search = "" } = req.query;
    const query = {
      userId: req.user.id,
    };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const notes = await Note.find(query).sort({ updatedAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    next(error);
  }
};

const createNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      res.status(400);
      throw new Error("Note title and content are required.");
    }

    const note = await Note.create({
      title: title.trim(),
      content: content.trim(),
      userId: req.user.id,
    });

    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
};

const updateNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const note = await Note.findOne({ _id: req.params.id, userId: req.user.id });

    if (!note) {
      res.status(404);
      throw new Error("Note not found.");
    }

    note.title = title ? title.trim() : note.title;
    note.content = content ? content.trim() : note.content;

    const updatedNote = await note.save();
    res.status(200).json(updatedNote);
  } catch (error) {
    next(error);
  }
};

const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

    if (!note) {
      res.status(404);
      throw new Error("Note not found.");
    }

    res.status(200).json({ message: "Note deleted successfully." });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
};
