import { getTopDishes } from "@/server-actions/menu/getTopDishes";

import Link from "next/link";
import { Suspense } from "react";
import MenuItemCard from "../menu/MenuCard";
import MenuItemSkeleton from "../loading/skeletons/MenuItemSkeleton";


 async function TopDishesContent() {
  const result = await getTopDishes();

  if (!result.success || result.topDishes.length === 0) {
    return null;
  }
  const dishes =result.topDishes;
  return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {dishes.map((dish) => (
         <MenuItemCard key={dish.id}  dish={dish}/>
        ))}
      </div>
  )}

export default async function TopDishes(){
 return(
   <section className="py-12">
      {/* header */}
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="mb-1 text-sm font-medium text-primary">
            Customer favorites
          </p>

          <h2 className="text-2xl font-bold text-text sm:text-3xl">
            Top Dishes
          </h2>
        </div>
        <Link
          href="/menu"
          className="hidden text-sm font-medium text-primary transition hover:text-primary-hover sm:block"
        >
          View All
        </Link>
      </div>

    {/* {Dish Grid} */}
    <Suspense fallback={ <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
  <MenuItemSkeleton key={index} />
))}
    </div>}>
      <TopDishesContent/>
    </Suspense>


    </section>
 )
}