import mongoose, {Schema} from 'mongoose';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    username : {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        index: true
    },
    email : {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    fullName : {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    avatar : {
        type: String, // we will store the avatar as a URL to the image in cloudinary or any other image hosting service
        required: true,
        trim: true
    },
    coverImage:{
        type: String, // we will store the cover image as a URL to the image in cloudinary or any other image hosting service
    },
    watchHistory: [
        {
        type: Schema.Types.ObjectId,
        ref: "Video"
        }
    ],

    password: {
        type: String,
        required: [true, "Password is required"],
    },
    refreshToken: {
        type: String,
    },

}, { timestamps: true });



userSchema.pre("save", async function(next){
    // check whtehter the passowrd is modified or not
    if(!this.isModified("password")) return next();

    // convert the password in hash 
    this.password =  bcrypt.hash(this.password,10);
    next();
})


//  check / compare password(sent by user) or password(bcrypted password)
userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password)
}

// generating access token 
userSchema.methods.generatesAccessToken = function(){
    return jwt.sign(
        {
             _id:this._id,
             email: this.email,
             username: this.username,
             fullName: this.fullName
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
           expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

// generating refresh token
userSchema.methods.generatesRefreshToken = function(){
     return jwt.sign(
        {
             _id:this._id,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
           expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}






export const User = mongoose.model('User', userSchema);