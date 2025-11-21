import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema({
    email: {
        type: String,
        required: [true, 'Please provide an email for this user.'],
        unique: true,
    },
    password: {
        type: String,
        required: [true, 'Please provide a password for this user.'],
    },
    credits: {
        type: Number,
        default: 1, // Give 1 free credit to start
    },
    stripeCustomerId: {
        type: String,
        unique: true,
        sparse: true, // Allow null/undefined but enforce uniqueness if present
    },
}, { timestamps: true });

const User = models.User || model('User', UserSchema);

export default User;
