"use client";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
type AddToCartProps = {
  id: string;
  name: string;
  price: number;
  image: string;
};
export default function AddToCartButton({
  id,
  name,
  price,
  image,
}: AddToCartProps) {
    const [quantity, setQuantity] = useState(1);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    // addToCart({
    //   id,
    //   name,
    //   price,
    //   image,
      
    // });
    addToCart({
  cartKey: id,
  productId: id,
  name,
  price,
  image,
  quantity,
  size: "",
  color: "",
});
    toast.success(`${name} added to cart`)
  };
  return (
    <>
      {" "}
      {/* Quantity */}
      <div className="mt-6">
        <p className="text-sm font-medium text-text">Quantity</p>

        <div className="mt-2 flex w-fit items-center rounded-lg border border-border bg-white">
          <button
          onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            type="button"
            className="flex h-11 w-11 items-center justify-center text-muted transition hover:text-primary"
            aria-label="Decrease quantity"
          >
            <FiMinus size={16} />
          </button>

          <span className="flex h-11 w-12 items-center justify-center border-x border-border text-sm font-medium text-text">
            {quantity}
          </span>

          <button
          onClick={() => setQuantity((prev) => prev + 1)}
            type="button"
            className="flex h-11 w-11 items-center justify-center text-muted transition hover:text-primary"
            aria-label="Increase quantity"
          >
            <FiPlus size={16} />
          </button>
        </div>
      </div>
      {/* Add to Cart */}
      <button
      onClick={handleAddToCart}
        type="button"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-semibold text-white transition hover:bg-primary-hover sm:w-fit sm:min-w-60"
      >
        <FiShoppingBag size={18} />
        Add to Cart
      </button>
    </>
  );
}
