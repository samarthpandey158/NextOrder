import FrontendLayout from "@/components/layouts/FrontendLayout";
import { getPublicRestaurants } from "@/server-actions/restaurants/getPublicRestaurants";
import Image from "next/image";
import Link from "next/link";
import { FiClock, FiMapPin, FiStar } from "react-icons/fi";

export const dynamic = "force-dynamic"
export default async function RestaurantsPage() {
  const { restaurants } = await getPublicRestaurants();
  return (
    <FrontendLayout>
      <main className="min-h-screen py-10">
        {/* header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-primary">
            Discover great food
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Restaurants
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Discover delicious meals from your favorite local restaurants and
            have them delivered straight to your door.
          </p>
        </div>
        {/* Restaurant grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {restaurants.map((restaurant) => (
            <Link
              key={restaurant.name}
              href={`/restaurants/${restaurant.name.toLowerCase().replaceAll(" ", "-")}`}
              className="group overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* image */}
              <div className="relative aspect-16/10 overflow-hidden bg-background">
                <Image
                  src={restaurant.image}
                  alt={restaurant.name}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                {/* Status */}
                <div className="absolute left-3 top-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium
      ${
        restaurant.isOpen ? "bg-white text-green-600" : "bg-black/70 text-white"
      }
    `}
                  >
                    {restaurant.isOpen ? "Open" : "Closed"}
                  </span>
                </div>
              </div>

              {/* {Details} */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-text transition group-hover:text-primary">
                      {restaurant.name}
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                      {restaurant.cuisine}
                    </p>
                    {/* Rating */}
                    <div className="flex shrink-0 items-center gap-1 rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-600">
                      <FiStar size={12} className="fill-current" />
                      {restaurant.rating}
                    </div>
                  </div>
            </div>
                              {/* Restaurant Info */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                    <div className="flex items-center gap-1.5">
                      <FiClock size={14} />
                      {restaurant.deliveryTime}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <FiMapPin size={14} />
                      {restaurant.location}
                    </div>
                  </div>

                  <div className="mt-3 border-t border-border pt-3 text-xs text-muted">
                    Delivery fee{" "}
                    <span className="font-medium text-text">
                      {restaurant.deliveryFee}
                    </span>
                  </div>
              </div>

              
            </Link>
          ))}
        </div>
      </main>
    </FrontendLayout>
  );
}
