import { db } from "@/db/db";
import { requireAdmin } from "../auth/requireAdmin";
import { desc } from "drizzle-orm";
import { restaurant } from "@/db/schema";


export async function getAllRestaurants() {
  try {
    await requireAdmin();
    const data = await db.query.restaurant.findMany({
      columns: {
        id: true,
        name: true,
        image: true,
        cuisine: true,
        deliveryTime: true,
        deliveryFee: true,
        street: true,
        city: true,
        state: true,
        postalCode: true,
        country: true,
        isOpen: true,
      },
      with: {
        reviews: {
          columns: {
            rating: true,
          },
        },
      },
      orderBy: desc(restaurant.createdAt),
    });

    //format the result
    const formattedRestaurants = data.map((restaurant) => {
      const ratings = restaurant.reviews.map((review) => review.rating);
      const averageRating =
        ratings.length > 0
          ? ratings.reduce((total, rating) => total + rating, 0) /
            ratings.length
          : 0;

      return {
        id: restaurant.id,
        name: restaurant.name,
        image: restaurant.image,
        cuisine: restaurant.cuisine,

        rating: Number(averageRating.toFixed(1)),

        deliveryTime: restaurant.deliveryTime,
        deliveryFee: Number(restaurant.deliveryFee),

        location: `${restaurant.street}, ${restaurant.city}`,

        isOpen: restaurant.isOpen,
      };
    });

    return {
        success:true,
        restaurants:formattedRestaurants
    }
  } catch (error) {
    console.error("Failed to fetch restaurants:", error);

    return {
      success: false,
      restaurants: [],
      message: "Failed to fetch restaurants.",
    };
  }
}
