import dbConnect from "@/lib/db";
import User from "@/models/User";

export const COST_PER_STORY = 1;

/**
 * Gets the current credit balance for a user.
 * If the user does not exist in the DB, creates them with 1 free credit.
 */
export async function getUserCredits(userId: string): Promise<number> {
    await dbConnect();

    let user = await User.findOne({ email: userId });

    if (!user) {
        // Create new user with default credits (defined in schema as 1)
        user = await User.create({ email: userId });
    }

    return user.credits;
}

/**
 * Deducts credits from a user's balance.
 * Throws an error if insufficient credits.
 */
export async function deductCredits(userId: string, amount: number = COST_PER_STORY): Promise<void> {
    await dbConnect();

    const user = await User.findOne({ email: userId });

    if (!user || user.credits < amount) {
        throw new Error("Insufficient credits");
    }

    user.credits -= amount;
    await user.save();
}

/**
 * Adds credits to a user's balance.
 */
export async function addCredits(userId: string, amount: number): Promise<void> {
    await dbConnect();

    const user = await User.findOne({ email: userId });

    if (user) {
        user.credits += amount;
        await user.save();
    } else {
        // Create user with initial credits + added amount
        // Note: Schema default is 1, so if we just create, they get 1.
        // We want to set it specifically.
        await User.create({ email: userId, credits: 1 + amount });
    }
}
