"use client";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
type MenuItemProps = {
  dish: {
    id: string;
    slug: string;
    name: string;
    description: string;
    price: number;
    image: string;
  };
};

export default function MenuItemCard({ dish }: MenuItemProps) {
  const addToCart = useCartStore((state) => state.addToCart);
  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    // addToCart({
    //   id: dish.id,
    //   name: dish.name,
    //   price: dish.price,
    //   image: dish.image,
    // });
    addToCart({
  cartKey: dish.id,
  productId: dish.id,
  name: dish.name,
  price: dish.price,
  image: dish.image,
  quantity: 1,
  size: "",
  color: "",
});

    toast.success(`${dish.name} added to cart`);
  };
  return (
    <Link
      className="group overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg"
      key={dish.name}
      href={`/menu/${dish.name.toLowerCase().replaceAll(" ", "-")}`}
    >
      {/* image */}
      <div className="relative aspect-4/3 overflow-hidden relative">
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

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-lg text-white transition group-hover:bg-primary-hover"
          >
            +
          </button>
        </div>
      </div>
    </Link>
  );
}
