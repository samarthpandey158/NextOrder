import { user } from "@/db/auth-schema";
import { getCurrentUser } from "./getCurrentUser";
import { redirect } from "next/navigation";
import { db } from "@/db/db";
import { eq } from "drizzle-orm";


export async function requireAdmin() {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
        redirect("/?login=true");
    }
    
    const [dbUser] = await db.select({
        role: user.role
    }).from(user).where(eq(user.id, currentUser.id)).limit(1);

    if (dbUser.role !== "ADMIN") {
        redirect("/");
    }

    return currentUser;
}