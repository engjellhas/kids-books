import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import clientPromise from "@/lib/mongodb-client";
import mongoose from "mongoose";

// Ensure DB connection
if (!mongoose.connection.readyState) {
    mongoose.connect(process.env.MONGODB_URI!);
}

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return new NextResponse("Mungon emaili ose fjalëkalimi", { status: 400 });
        }

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return new NextResponse("Përdoruesi ekziston tashmë", { status: 400 });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await User.create({
            email,
            password: hashedPassword,
            credits: 1, // Free credit
        });

        return NextResponse.json({ message: "Përdoruesi u krijua me sukses" }, { status: 201 });

    } catch (error: any) {
        console.error("Registration Error:", error);
        return new NextResponse("Gabim gjatë regjistrimit", { status: 500 });
    }
}
