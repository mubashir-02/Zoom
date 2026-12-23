import User from "../models/user.model.js";
import bcrypt , {hash} from "bcrypt";
import httpStatus from "http-status";   

const login = async (req, res) => {
    const {email, password} = req.body;
    
};

const register = async (req, res) => {
    const {name, email, password} = req.body;

    try {
        const existingUser = await User.findOne({username: email});
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message: "User already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            name,
            username: email,
            password: hashedPassword
        });
        await user.save();
        res.status(httpStatus.CREATED).json({message: "User registered successfully"});
    } 
    catch (error) {
        res.json({message: "something went wrong"});
    }
}