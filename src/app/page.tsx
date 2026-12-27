import LoginRedirectHandler from "@/components/auth/LoginRedirectHandler";
import Banner from "@/components/Home/Banner";
import CategorySection from "@/components/Home/CategorySection";
import TopDishes from "@/components/Home/TopDishes";
import FrontendLayout from "@/components/layouts/FrontendLayout";

export const dynamic = "force-dynamic"
export default function Home() {
  return (
   <FrontendLayout>
    <div className="mt-8">
      <Banner/>
      <CategorySection/>
      <TopDishes/>
      <LoginRedirectHandler/>
    </div>
   </FrontendLayout>
  );
}
