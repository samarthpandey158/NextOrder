"use server"
import { menuItem } from "@/db/schema";
import { requireAdmin } from "../auth/requireAdmin";
import { db } from "@/db/db";
import { eq } from "drizzle-orm";
import { deleteFromCloudinary } from "@/services/uploadToCloudinary";

export async function deleteMenuItem(id: string) {
  await requireAdmin();

  try {
    const existingMenuItem = await db.query.menuItem.findFirst({
      where: eq(menuItem.id, id),
      columns: {
        id: true,
        imagePublicId: true,
      },
    });

    if (!existingMenuItem) {
      return {
        success: false,
        error: "Menu item not found",
      };
    }

    await deleteFromCloudinary(existingMenuItem.imagePublicId);

    await db.delete(menuItem).where(eq(menuItem.id, id));

    return {
      success: true,
      message: "Menu item deleted successfully",
    };
  } catch (error) {
    console.error("Delete menu item error:", error);

    return {
      success: false,
      error: "Failed to delete menu item",
    };
  }
}
