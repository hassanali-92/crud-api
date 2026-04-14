import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
    },
    email: {
        type: String,
        required: [true, "Email address is required"],
        unique: true,
        match: [/.+\@.+\..+/, "Please provide a valid email address"],
    },
    age: {
        type: Number,
        min: [1, "Age must be a positive number"],
    }
}, { timestamps: true });

export default mongoose.model('User', userSchema);