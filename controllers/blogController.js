const Blog = require("../models/Blog");


// GET ALL BLOGS

exports.getBlogs = async(req,res)=>{

    try{

        const blogs = await Blog.find();

        res.json(blogs);

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// CREATE BLOG

exports.createBlog = async(req,res)=>{

    try{

        const blog = await Blog.create({

            title:req.body.title,

            description:req.body.description,

            category:req.body.category,

            author:req.user.id

        });


        res.json(blog);


    }
    catch(error){

        res.status(500).json(error);

    }

};

// DELETE BLOG

exports.deleteBlog = async(req,res)=>{

    try{

        await Blog.findByIdAndDelete(
            req.params.id
        );


        res.json({
            message:"Blog Deleted"
        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};