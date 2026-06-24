// // new
// // import express from 'express'

// // old
// const express = require ("express")
// const mongoose = require ("mongoose")
// // create instance for express
// const app = express()
// //to use express data in json formate
// app.use(express.json())
// // to estabilos th mongo db conn.
// mongoose.connect(
//   "mongodb+srv://adityasrivastava3999_db_user:s8vfdv7gCRMqmWYU@cluster0.cj9tmby.mongodb.net/myDatabase?retryWrites=true&w=majority&appName=Cluster0/blogdb"
// )
// .then(() => console.log("MongoDB Connected"))
// .catch(err => console.log(err));

// app.get('/',(req,res)=>{
//     res.send("hello adi")
// })

// //create new schema fror define i/p data type
// const blogSchema = new mongoose.Schema(
//     {
//         title: {type: String, required:true},
//         author:{type: String, require:true},
//         content:{type: String, require:true}
//     }
// )
// // create model for schema
// const Blog = mongoose.model("blog",blogSchema)
// // apply curd opt on blog app
// // add.blog using post method
// app.post('/',async(req,rees)=>{
//     console.log("Req body",req.body)

//     try {
//         const myBlog = await Blog.create(req.body)
//         res.status(201).json(myBlog)
//     } catch (error) {
//         res.status(400).json({err:error.message})  
//     }
// })


// //to run app on port
//  app.listen(3000,()=>{
//     console.log("server rn on port 3k")
//  })

// const express = require("express");
// const mongoose = require("mongoose");
// const dotenv = require(dotenv)
// dotenv.config()

// const app = express();

// app.use(express.json());

// // MongoDB Connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.log(err));

// // Schema
// const blogSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//     },
//     author: {
//       type: String,
//       required: true,
//     },
//     content: {
//       type: String,
//       required: true,
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// // Model
// const Blog = mongoose.model("Blog", blogSchema);

// // CREATE BLOG
// app.post("/", async (req, res) => {
//   try {
//     const newBlog = await Blog.create(req.body);
//     res.status(201).json(newBlog);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// // GET ALL BLOGS
// app.get("/", async (req, res) => {
//   try {
//     const blogs = await Blog.find();
//     res.json(blogs);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // GET SINGLE BLOG BY ID
// app.get("/:id", async (req, res) => {
//   try {
//     const blog = await Blog.findById(req.params.id);

//     if (!blog) {
//       return res.status(404).json({
//         message: "Blog not found",
//       });
//     }

//     res.json(blog);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });

// // DELETE BLOG
// app.delete("/:id", async (req, res) => {
//   try {
//     const deletedBlog = await Blog.findByIdAndDelete(req.params.id);

//     if (!deletedBlog) {
//       return res.status(404).json({
//         message: "Blog not found",
//       });
//     }

//     res.json({
//       message: "Blog deleted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });

// // UPDATE BLOG
// app.put("/:id", async (req, res) => {
//   try {
//     const updatedBlog = await Blog.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       {
//         new: true,
//         runValidators: true,
//       }
//     );

//     if (!updatedBlog) {
//       return res.status(404).json({
//         message: "Blog not found",
//       });
//     }

//     res.json(updatedBlog);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });

// // Start Server
// const PORT = 3000;

// app.listen(process.env.PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app =  express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Connection Error:", err));

// Schema
const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Model
const Blog = mongoose.model("Blog", blogSchema);

// CREATE BLOG
app.post("/", async (req, res) => {
  try {
    const newBlog = await Blog.create(req.body);
    res.status(201).json(newBlog);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// GET ALL BLOGS
app.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// GET SINGLE BLOG BY ID
app.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// UPDATE BLOG
app.put("/:id", async (req, res) => {
  try {
    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedBlog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.status(200).json(updatedBlog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// DELETE BLOG
app.delete("/:id", async (req, res) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);

    if (!deletedBlog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.status(200).json({
      message: "Blog deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});