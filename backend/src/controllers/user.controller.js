import User from "../models/user.model.js";
import bcrypt , {hash} from "bcrypt";
import httpStatus from "http-status"; 
import crypto from "node:crypto";  

const login = async (req, res) => {
    const {username, password} = req.body;
    if(!username || !password){
        return res.status(httpStatus.BAD_REQUEST).json({message: "Please provide username and password"});
    }
    try {
        const user = await User.findOne({username});
        if(!user) {
            return res.status(httpStatus.NOT_FOUND).json({message: "User not found"});
        }

        if(await bcrypt.compare(password, user.password)){
            let token = crypto.randomBytes(20).toString('hex');
            user.token = token;
            await user.save();
            res.status(httpStatus.OK).json({message: "Login successful", token});
        }
        else {
            return res.status(httpStatus.UNAUTHORIZED).json({message: "Invalid password"});
        }
    }
    catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({message: "something went wrong"});
    }
    
    
};

const register = async (req, res) => {
    const {name, username, password} = req.body;

    try {
        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message: "User already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            name,
            username,
            password: hashedPassword
        });
        await user.save();
        res.status(httpStatus.CREATED).json({message: "User registered successfully"});
    } 
    catch (error) {
        res.json({message: "something went wrong"});
    }
}

export {login, register};