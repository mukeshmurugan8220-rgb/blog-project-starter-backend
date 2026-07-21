const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");


// Signup

exports.signup = async(req,res)=>{

    try{

        const {name,email,password}=req.body;


        const existUser = await User.findOne({email});


        if(existUser){

            return res.status(400).json({
                message:"User already exists"
            });

        }


        const hashPassword = await bcrypt.hash(password,10);


        const user = await User.create({

            name,
            email,
            password:hashPassword

        });


        res.json({

            message:"Signup Success",
            user

        });


    }
    catch(error){

        res.status(500).json(error);

    }

};




// Login

exports.login = async(req,res)=>{


    try{


        const {email,password}=req.body;


        const user = await User.findOne({email});


        if(!user){

            return res.status(404).json({
                message:"User not found"
            });

        }



        const match = await bcrypt.compare(
            password,
            user.password
        );



        if(!match){

            return res.status(400).json({
                message:"Wrong password"
            });

        }



        const token = jwt.sign(
            {
                id:user._id
            },
            "secretkey",
            {
                expiresIn:"1d"
            }
        );



        res.json({

            message:"Login Success",
            token

        });


    }
    catch(error){

        res.status(500).json(error);

    }

};