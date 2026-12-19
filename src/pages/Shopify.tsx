import ShopifyHero from '../components/sections/ShopifyHero';
import ShopifyServices from '../components/sections/ShopifyServices';
import ShopifyPlus from '../components/sections/ShopifyPlus';
import ShopifyReviews from '../components/sections/ShopifyReviews';
import ShopifyFAQ from '../components/sections/ShopifyFAQ';
import CTA from '../components/sections/CTA'; // Reusing the CTA from Services page

export default function Shopify() {
  return (
    <div>
      <ShopifyHero />
      <ShopifyServices />
      <ShopifyPlus />
      <ShopifyReviews />
      <ShopifyFAQ />
      <CTA />
    </div>
  );
}