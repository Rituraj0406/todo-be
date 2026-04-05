import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    providers: {
        type: [String],
        default: ["local"]
    },
    avatar: {
        type: String,
        default: null
    },
    googleId: {
        type: String,
        default: null
    },
    password: {
        type: String,
        required: function () {
            return this.providers && this.providers.includes('local');
        }
    },
    resetPasswordToken: {
        type: String
    },
    resetPasswordExpire: {
        type: Date
    }
}, {timestamps: true});

export default mongoose.model('User', userSchema);