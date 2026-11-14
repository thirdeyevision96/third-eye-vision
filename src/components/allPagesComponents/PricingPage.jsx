import PricingHero from '../pricingComponents/PricingHero';
import PricingGrid from '../pricingComponents/PricingGrid';
import PricingBrandPromise from '../pricingComponents/PricingBrandPromise';


import Navbar from '../commonComponents/Navbar'
import Footer from '../commonComponents/Footer'


export default function PricingPage() {
  return (
    <>
        <div className="min-h-screen bg-charcoal-950">
            <Navbar />
            <main>
                <PricingHero />
                <PricingGrid />
                <PricingBrandPromise />
            </main>
            <Footer />
        </div>
    </>
  );
}