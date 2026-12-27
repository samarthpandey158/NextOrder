import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  return (
    <div className="relative overflow-hidden rounded-lg">
      {/* Desktop Background */}
      <Image
        src="/images/main-banner-bg.png"
        alt="Banner"
        width={2000}
        height={700}
        className="hidden h-auto w-full md:block"
      />

      {/* Mobile Background */}
      <Image
        src="/images/main-banner-bg-sm.png"
        alt="Banner"
        width={1000}
        height={1200}
        className="block h-auto w-full md:hidden"
      />

      {/* content */}
      <div className="absolute inset-0 flex w-full flex-col items-center justify-end px-5 pb-8 text-center sm:px-8 md:items-start md:justify-center md:px-14 md:pb-0 md:text-left lg:px-20">
        <h1 className="max-w-70 text-3xl font-bold leading-tight text-white sm:max-w-md md:max-w-lg md:text-5xl lg:text-6xl">
          Delicious Food.
          <br />
          Delivered to Your Door.
        </h1>
         <Link
        href="/restaurants"
        className="mt-4 cursor-pointer rounded-md bg-white px-7 py-3 text-sm font-semibold text-zinc-700 transition sm:mt-6"
        >
        Order Now
        </Link>
      </div>
       
    </div>
  );
}
