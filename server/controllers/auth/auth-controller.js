const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'CLIENT_SECRET_KEY';
// Cross-site cookies (Vercel frontend -> Render backend) require SameSite=None + Secure.
const isProd = process.env.NODE_ENV === 'production' || (process.env.CLIENT_URL || '').startsWith('https://');
const cookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
};

const registerUser = async (req, res) => {
    const {username, email, password} = req.body;
    try{
        const checkUser = await  User.findOne({email});
        if(checkUser)
            return res.status(400).json({
                success: false,
                message : "User already exists with the same email! Please try again later"
            })

        const hashPassword = await bcrypt.hash(password, 10);

        const newUser =  new User({
            username,
            email,
            password : hashPassword
        });

        await  newUser.save();
        res.status(201).json({
            success : true,
            message:"Registeration successfully"
        })
    }catch (e) {
        console.log(e);
        res.status(401).json({
            success : false,
            message : "Some error occured"
        })
    }
}

const loginUser = async (req, res) => {
    const {email, password} = req.body;
    try{
        const checkUser = await  User.findOne({email});
        if(!checkUser){
            return res.status(400).json({
                success : false,
                message : "User doesn't exists Please register first"
            })
        }
        const checkPasswordMatch = await bcrypt.compare(password, checkUser.password);
        if(!checkPasswordMatch){
            return  res.status(401).json({
                success : false,
                message : "Incorrect password ! Please try agnain "
            });
        }

        const token = jwt.sign({
            id : checkUser._id,
            role : checkUser.role ,
            email : checkUser.email,
            userName : checkUser.username
        }, JWT_SECRET, {expiresIn: '60m'});

        res.cookie('token', token, cookieOptions).json({
            success : true,
            message : 'Logged in successfully',
            user : {
                email : checkUser.email,
                role : checkUser.role,
                id : checkUser._id,
                userName : checkUser.username
            }
        })

        // res.status(200).json({
        //     success : true,
        //     message:"login successfully"
        // })
    }catch (e) {
        console.log(e);
        res.status(401).json({
            success : false,
            message : "Some error occured"
        })
    }
}

const logoutUser = async function(req, res){
    res.clearCookie('token', cookieOptions).json({
        success : true,
        message : "Logged out successfully!"
    })
}

const authMiddleware = async function(req, res, next){
    const token = req.cookies.token;
    if(!token) return res.status(401).json({
        success : false,
        message : 'Unauthorized user!'
    })

    try{
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    }catch(error){
        res.status(401).json({
            success : false,
            message : "Unauthorized user!"
        })
    }
}


module.exports = { registerUser, loginUser, logoutUser, authMiddleware}