const mongoose = require("mongoose");


const blogSchema = mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },

    category:{
        type:String
    },

    author:{
        type:String,
        default:"Mukesh"
    }


},{
    timestamps:true
});


module.exports = mongoose.model("Blog",blogSchema);