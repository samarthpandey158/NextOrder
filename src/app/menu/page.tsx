import FrontendLayout from "@/components/layouts/FrontendLayout";
import MenuItemCard from "@/components/menu/MenuCard";
import { menuCategories } from "@/constants/menuCategoies";
import { getPublicMenuItems } from "@/server-actions/menu/getPublicMenuItems";

import Link from "next/link";

export const dynamic = "force-dynamic";

type MenuItemProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function MenuPage({ searchParams }: MenuItemProps) {
  const { category } = await searchParams;

  const selectedCategory = category ?? "all";

  const result = await getPublicMenuItems(
    selectedCategory === "all" ? undefined : selectedCategory,
  );

  const menuItems = result.menuItems;
  const selectedCategoryLabel =
    selectedCategory === "all"
      ? "All Dishes"
      : (menuCategories.find((item) => item.slug === selectedCategory)?.label ??
        "All Dishes");
  return (
    <FrontendLayout>
      <main className="min-h-screen pb-16">
        {/* Header */}
        <section className="mx-auto max-w-3xl px-6 pt-10 text-center">
          <p className="text-sm font-medium text-primary">Explore our menu</p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
            Delicious food for every craving
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Browse our selection of delicious meals, desserts, and drinks from
            restaurants near you.
          </p>
        </section>

        <section className="mx-auto mt-8 max-w-7xl px-6 md:px-16 lg:px-24 xl:px-32">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Link
              href="/menu"
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                selectedCategory === "all"
                  ? "bg-primary text-white"
                  : "border border-border bg-white text-muted hover:border-primary hover:text-primary"
              }`}
            >
              All
            </Link>
            {menuCategories.map((category) => (
              <Link
                href={`/menu?category=${category.slug}`}
                type="button"
                key={category.slug}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  selectedCategory === category.slug
                    ? "bg-primary text-white"
                    : "border border-border bg-white text-muted hover:border-primary hover:text-primary"
                }`}
              >
                {category.label}
              </Link>
            ))}
          </div>
        </section>

        {/* menu */}
        <section className="mx-auto mt-8 max-w-7xl px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-muted">
                {menuItems.length} delicious meals
              </p>

              <h2 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
               {selectedCategoryLabel}
              </h2>
            </div>
          </div>

          {menuItems.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {menuItems.map((dish) => (
                <MenuItemCard dish={dish} key={dish.id} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-border bg-white px-6 py-12 text-center">
              <p className="font-medium text-text">No dishes found</p>

              <p className="mt-1 text-sm text-muted">
                There are no dishes available in this category yet.
              </p>
            </div>
          )}
        </section>
      </main>
    </FrontendLayout>
  );
}
