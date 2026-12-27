import FrontendLayout from "@/components/layouts/FrontendLayout";
import RatingFrom from "@/components/restaurant/RatingFrom";
import { getPublicRestaurant } from "@/server-actions/restaurants/getPublicRestautant";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiClock, FiMapPin, FiStar } from "react-icons/fi";

type RestaurantPageProps = {
  params: Promise<{
    restaurant: string;
  }>;
};

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const { restaurant: slug } = await params;

  const result = await getPublicRestaurant(slug);

  if (!result.success || !result.restaurant) {
    notFound();
  }

  const restaurant = result.restaurant;
  return (
    <FrontendLayout>
      <main className="min-h-screen pb-16">
        {/* Restaurant Hero */}
        <section className="relative">
          <div className="relative h-56 overflow-hidden sm:h-72 md:h-80">
            <Image
              src={restaurant.image}
              alt={restaurant.name}
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/45" />

            <div className="absolute inset-0 mx-auto flex max-w-7xl items-end px-6 pb-8 md:px-16 lg:px-24 xl:px-32">
              <div className="text-white">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                    restaurant.isOpen ? "bg-green-500" : "bg-black/70"
                  }`}
                >
                  {restaurant.isOpen ? "Open now" : "Closed"}
                </span>

                <h1 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
                  {restaurant.name}
                </h1>

                <p className="mt-2 text-sm text-white/80">{restaurant.cuisine}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between md:px-16 lg:px-24 xl:px-32">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
              <div className="flex items-center gap-2">
                <FiStar size={16} className="fill-current text-orange-500" />
                <span className="font-medium text-text">{restaurant.rating}</span>
                <span>ratings</span>
              </div>
              <div className="flex items-center gap-2">
                <FiClock size={16} />
                <span>{restaurant.deliveryTime}</span>
              </div>

              <div className="flex items-center gap-2">
                <FiMapPin size={16} />
                <span>{restaurant.location}</span>
              </div>

              <span>
                Delivery fee{" "}
                <strong className="font-medium text-text">${restaurant.deliveryFee}</strong>
              </span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted">
             {restaurant.description}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl pt-10 md:px-16 lg:px-24">
          {/* Menu Header */}
          <div>
            <p className="text-sm font-medium text-primary">{restaurant.name} menu</p>

            <h2 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
              Explore our menu
            </h2>
          </div>

          {/* menu items */}
          <div className="mt-8">
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {restaurant.menuItems.map((dish) => (
                <Link
                  className="group overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg"
                  key={dish.name}
                  href={`/menu/${dish.name.toLowerCase().replaceAll(" ", "-")}`}
                >
                  {/* image */}
                  <div className="relative aspect-4/3 overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      className="object-cover transition duration-300 group-hover:scale-105"
                      fill
                    />
                  </div>
                  {/* details */}
                  <div className="p-4">
                    <h3 className="text-base font-semibold text-text transition group-hover:text-primary">
                      {dish.name}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
                      {dish.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">
                        ${dish.price.toFixed(2)}
                      </span>

                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-lg text-white transition group-hover:bg-primary-hover">
                        +
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Leave a Rating */}
          <RatingFrom restaurantId={restaurant.id}/>

        {/* Customer Reviews */}
        {restaurant.reviews.length > 0 && <div className="mx-auto mt-8 max-w-7xl pb-10 md:px-16 lg:px-24 xl:px-32">
          <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
            <div>
              <p className="text-sm font-medium text-primary">
                Customer feedback
              </p>

              <h2 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
                What customers are saying
              </h2>

              <p className="mt-2 text-sm text-muted">
                See what other customers think about their experience with Fresh
                Bowl.
              </p>
            </div>

            {/* Reviews */}
            <div className="mt-8 divide-y divide-border">
              {restaurant.reviews.map((review) => (
                <div
                  key={review.id}
                  className="py-6 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="font-semibold text-text">{review.user.name}</h4>

                      <div className="mt-1 flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <FiStar
                            key={star}
                            size={15}
                            className={
                              star <= review.rating
                                ? "fill-current text-orange-500"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-muted">{review.createdAt.toLocaleDateString()}</span>
                  </div>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>}
      </main>
    </FrontendLayout>
  );
}
