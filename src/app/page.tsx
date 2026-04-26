import BannerOne from "@/components/banner/BannerOne";
import FeatureOne from "@/components/feature/FeatureOne";
import HeaderOne from "@/components/header/HeaderOne";
import FeatureDiscount from "@/components/product/FeatureDiscount";
import TrandingProduct from "@/components/product/TrandingProduct";
import FooterOne from "@/components/footer/FooterOne";
import { CartProvider } from "@/components/header/CartContext";

export default function Home() {
  return (
    <CartProvider>
      <div className="demo-one">
        <HeaderOne />
        <BannerOne />
        <FeatureOne />
        <FeatureDiscount />
        <TrandingProduct />
        <FooterOne />
      </div>
    </CartProvider>
  );
}