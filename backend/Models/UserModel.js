import mongoose from "mongoose";
import bcrypt from "bcrypt";
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
      email:{
        type:String
    },
   
    
    password:{
        type:String,
        required:true
    },
    isMFA:{
        type:Boolean,
        required:false,
    },
    twoFactorSecret:{
        type:String
    },
   
    profileImage: {
        type: String 
    },
    resetToken: { type: String },
    resetTokenExpiry: { type: Date }

},
{timestamps:true});

userSchema.pre('save',async function(next){
    const user=this;
    if(!user.isModified('password')) return next();
    try {
        const salt=await bcrypt.genSalt(10);
        const hashedpassword=await bcrypt.hash(user.password,salt);
        user.password=hashedpassword;
        next();
    } catch (error) {
        return next(error);
    }
})
userSchema.methods.comparePassword=async function(candidatePassword){
    try {
        const isMatch=await bcrypt.compare(candidatePassword,this.password);
        return isMatch;
    } catch (error) {
        throw error;
    }
}

const User = mongoose.model('User', userSchema);

export default User;
