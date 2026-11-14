import Navbar from '../commonComponents/Navbar'
import Footer from '../commonComponents/Footer'

import PackageHero from '../packageComponents/PackageHero';
import PackageTerms from '../packageComponents/PackageTerms';
import PackageCardShow from '../packageComponents/PackageCardShow';


export default function PackagePage() {
  return (
    <>
        <div className="min-h-screen bg-charcoal-950">
            <Navbar />
            <main>
                <PackageHero />
                <PackageCardShow />
                <PackageTerms />
            </main>
            <Footer />
        </div>
    </>
  );
}