import { m } from "framer-motion";

const imageURL = `https://res.cloudinary.com/dqmk7jkk2/image/upload/v1791895344/third-eye-vision/other-images`;

const cloudinaryFolders = {
    default: {
        defaultImagesURL: `${imageURL}/default-images/`,
        imagesName: {
            defaultImage: 'default-image.png',
        }   
    },

    home: {
        homeHeroImages: {
            homeHeroImagesURL: `${imageURL}/home-images/home-hero-images/`,
            imagesName: {
                mobileHomeHeroImage: 'mobile-home-hero-image.png',
                tabletHomeHeroImage: 'tablet-home-hero-images.png', 
                laptopHomeHeroImage: 'laptop-home-hero-image.jpg',
            }
        },
        servicesImages: {
            servicesImagesURL: `${imageURL}/home-images/services-images/`,
            imagesName: {
                weddingPhotography: 'wedding-photography.png',
                weddingVideography: 'wedding-videography.png',
                makeupStudio: 'makeup-studio.png',
                preWeddingShoots: 'pre-wedding.png',
                otherEvents: 'other-events.png',
            }
        },
        offerZoneImages: {
            offerZoneImagesURL: `${imageURL}/home-images/offer-zone-images/`,
            imagesName: {
                offerZoneImage: 'offer-zone-image.png',         
            }
        },
        ourWorkImages: {
            ourWorkImagesURL: `${imageURL}/home-images/our-work-images/`,
            imagesName: {
                weddingStories: 'ourWork-wedding-stories.png',
                cinematicFilms: 'ourWork-cinematic-films.png',
                preWeddingMoments: 'ourWork-pre-wedding-moments.png',
                bridalDetails: 'ourWork-bridal-details.png',
                everyCelebration: 'ourWork-every-celebration.png',
            }
        },
    },

    about: {
        aboutHeroImages: {
            aboutHeroImagesURL: `${imageURL}/about-images/about-hero-images/`,
            imagesName: {
                mobileAboutHeroImage: 'mobile-about-hero-image.png',
                tabletAboutHeroImage: 'tablet-about-hero-image.png',
                laptopAboutHeroImage: 'laptop-about-hero-image.png',
            }            
        },
        aboutMeImages: {
            aboutMeImagesURL: `${imageURL}/about-images/about-me-images/`,
            imagesName: {   
                aboutMeImage: 'about-me-image.png',
            }
        }
    },

    gallery: {
        galleryHeroImages: {
            galleryHeroImagesURL: `${imageURL}/gallery-images/gallery-hero-images/`,
            imagesName: {
                mobileGalleryHeroImage: 'mobile-gallery-hero-image.png',
                tabletGalleryHeroImage: 'tablet-gallery-hero-image.png',
                laptopGalleryHeroImage: 'laptop-gallery-hero-image.png', 
            }
        }
    },

    deliverables: {
        deliverablesHeroImages: {
            deliverablesHeroImagesURL: `${imageURL}/deliverables-images/deliverables-hero-images/`,
            imagesName: {
                mobileDeliverablesHeroImage: 'mobile-deliverables-hero-image.png',
                tabletDeliverablesHeroImage: 'tablet-deliverables-hero-image.png',
                laptopDeliverablesHeroImage: 'laptop-deliverables-hero-image.png',
            }
        }
    },

    policy: {
        policyHeroImages: {
            policyHeroImagesURL: `${imageURL}/policy-images/policy-hero-images/`,
            imagesName: {
                mobilePolicyHeroImage: 'mobile-policy-hero-image.png',
                tabletPolicyHeroImage: 'tablet-policy-hero-image.png',
                laptopPolicyHeroImage: 'laptop-policy-hero-image.png',
            }
        }
    },

    contact: {
        contactHeroImages: {
            contactHeroImagesURL: `${imageURL}/contact-images/contact-hero-images/`,
            imagesName: {
                mobileContactHeroImage: 'mobile-contact-hero-image.png',
                tabletContactHeroImage: 'tablet-contact-hero-image.png',
                laptopContactHeroImage: 'laptop-contact-hero-image.png',
            }
        },
        visitOurStudio: {
            visitOurStudioImagesURL: `${imageURL}/contact-images/visit-our-studio-images/`,
            imagesName: {
                visitOurStudioImage: `visit-our-studio-image.png`,
            }
        }
    },

    pricing: {
        pricingHeroImages: {
            pricingHeroImagesURL: `${imageURL}/pricing-images/pricing-hero-images/`,
            imagesName: {
                mobilePricingHeroImage: 'mobile-pricing-hero-image.png',
                tabletPricingHeroImage: 'tablet-pricing-hero-image.png',
                laptopPricingHeroImage: 'laptop-pricing-hero-image.png',
            }
        },
        ourPricingImages: {
            ourPricingImagesURL: `${imageURL}/pricing-images/our-pricing-images/`,
            imagesName: {
                traditionalPhotographyVideography: 'traditional-photography-videography.png',
                candidPhotography: 'candid-photography.png',
                cinematography: 'cinematography.png',
                candidCinematography: 'candid-cinematography.png',
                aerialDroneCoverage: 'aerial-drone-coverage.png',
                fpvDroneCinematography: 'fpv-drone-cinematography.png',
                instantMobileReels: 'instant-mobile-reels.png',
                preWeddingShoots: 'pre-wedding-shoots.png', 
            }
        }
    },

    package: {
        packageHeroImages: {
            packageHeroImagesURL: `${imageURL}/package-images/package-hero-images/`,    
            imagesName: {
                mobilePackageHeroImage: 'mobile-package-hero-image.png',
                tabletPackageHeroImage: 'tablet-package-hero-image.png',
                laptopPackageHeroImage: 'laptop-package-hero-image.png',
            }
        },
        packageCardImages: {
            packageCardImagesURL: `${imageURL}/package-images/package-card-images/`,
            imagesName: {
                budgetPackageImage: 'budget-package-image.png',
                premiumPackageImage: 'premium-package-image.png',
                luxuryPackageImage: 'luxury-package-image.png',
            }
        }
    },


}




const allImages = {

    defaultImages: {
        defaultImage: `${cloudinaryFolders.default.defaultImagesURL}${cloudinaryFolders.default.imagesName.defaultImage}`,
    },

    homeImages: {
        mobileHomeHeroImage: `${cloudinaryFolders.home.homeHeroImages.homeHeroImagesURL}${cloudinaryFolders.home.homeHeroImages.imagesName.mobileHomeHeroImage}`,
        tabletHomeHeroImage: `${cloudinaryFolders.home.homeHeroImages.homeHeroImagesURL}${cloudinaryFolders.home.homeHeroImages.imagesName.tabletHomeHeroImage}`,
        laptopHomeHeroImage: `${cloudinaryFolders.home.homeHeroImages.homeHeroImagesURL}${cloudinaryFolders.home.homeHeroImages.imagesName.laptopHomeHeroImage}`,

        weddingPhotography: `${cloudinaryFolders.home.servicesImages.servicesImagesURL}${cloudinaryFolders.home.servicesImages.imagesName.weddingPhotography}`,
        weddingVideography: `${cloudinaryFolders.home.servicesImages.servicesImagesURL}${cloudinaryFolders.home.servicesImages.imagesName.weddingVideography}`,
        makeupStudio:       `${cloudinaryFolders.home.servicesImages.servicesImagesURL}${cloudinaryFolders.home.servicesImages.imagesName.makeupStudio}`,
        preWeddingShoots:   `${cloudinaryFolders.home.servicesImages.servicesImagesURL}${cloudinaryFolders.home.servicesImages.imagesName.preWeddingShoots}`,
        otherEvents:        `${cloudinaryFolders.home.servicesImages.servicesImagesURL}${cloudinaryFolders.home.servicesImages.imagesName.otherEvents}`,

        offerZoneImage: `${cloudinaryFolders.home.offerZoneImages.offerZoneImagesURL}${cloudinaryFolders.home.offerZoneImages.imagesName.offerZoneImage}`,

        weddingStories:     `${cloudinaryFolders.home.ourWorkImages.ourWorkImagesURL}${cloudinaryFolders.home.ourWorkImages.imagesName.weddingStories}`,
        cinematicFilms:     `${cloudinaryFolders.home.ourWorkImages.ourWorkImagesURL}${cloudinaryFolders.home.ourWorkImages.imagesName.cinematicFilms}`,
        preWeddingMoments:  `${cloudinaryFolders.home.ourWorkImages.ourWorkImagesURL}${cloudinaryFolders.home.ourWorkImages.imagesName.preWeddingMoments}`,
        bridalDetails:      `${cloudinaryFolders.home.ourWorkImages.ourWorkImagesURL}${cloudinaryFolders.home.ourWorkImages.imagesName.bridalDetails}`,
        everyCelebration:   `${cloudinaryFolders.home.ourWorkImages.ourWorkImagesURL}${cloudinaryFolders.home.ourWorkImages.imagesName.everyCelebration}`,
    },

    aboutImages: {
        mobileAboutHeroImage: `${cloudinaryFolders.about.aboutHeroImages.aboutHeroImagesURL}${cloudinaryFolders.about.aboutHeroImages.imagesName.mobileAboutHeroImage}`,
        tabletAboutHeroImage: `${cloudinaryFolders.about.aboutHeroImages.aboutHeroImagesURL}${cloudinaryFolders.about.aboutHeroImages.imagesName.tabletAboutHeroImage}`,
        laptopAboutHeroImage: `${cloudinaryFolders.about.aboutHeroImages.aboutHeroImagesURL}${cloudinaryFolders.about.aboutHeroImages.imagesName.laptopAboutHeroImage}`,

        aboutMeImage: `${cloudinaryFolders.about.aboutMeImages.aboutMeImagesURL}${cloudinaryFolders.about.aboutMeImages.imagesName.aboutMeImage}`,
    },

    galleryImages: {
        mobileGalleryHeroImage: `${cloudinaryFolders.gallery.galleryHeroImages.galleryHeroImagesURL}${cloudinaryFolders.gallery.galleryHeroImages.imagesName.mobileGalleryHeroImage}`,
        tabletGalleryHeroImage: `${cloudinaryFolders.gallery.galleryHeroImages.galleryHeroImagesURL}${cloudinaryFolders.gallery.galleryHeroImages.imagesName.tabletGalleryHeroImage}`,
        laptopGalleryHeroImage: `${cloudinaryFolders.gallery.galleryHeroImages.galleryHeroImagesURL}${cloudinaryFolders.gallery.galleryHeroImages.imagesName.laptopGalleryHeroImage}`,
    },

    deliverablesImages: {
        mobileDeliverablesHeroImage: `${cloudinaryFolders.deliverables.deliverablesHeroImages.deliverablesHeroImagesURL}${cloudinaryFolders.deliverables.deliverablesHeroImages.imagesName.mobileDeliverablesHeroImage}`,
        tabletDeliverablesHeroImage: `${cloudinaryFolders.deliverables.deliverablesHeroImages.deliverablesHeroImagesURL}${cloudinaryFolders.deliverables.deliverablesHeroImages.imagesName.tabletDeliverablesHeroImage}`,
        laptopDeliverablesHeroImage: `${cloudinaryFolders.deliverables.deliverablesHeroImages.deliverablesHeroImagesURL}${cloudinaryFolders.deliverables.deliverablesHeroImages.imagesName.laptopDeliverablesHeroImage}`,
    },
    
    policyImages: {
        mobilePolicyHeroImage: `${cloudinaryFolders.policy.policyHeroImages.policyHeroImagesURL}${cloudinaryFolders.policy.policyHeroImages.imagesName.mobilePolicyHeroImage}`,
        tabletPolicyHeroImage: `${cloudinaryFolders.policy.policyHeroImages.policyHeroImagesURL}${cloudinaryFolders.policy.policyHeroImages.imagesName.tabletPolicyHeroImage}`,
        laptopPolicyHeroImage: `${cloudinaryFolders.policy.policyHeroImages.policyHeroImagesURL}${cloudinaryFolders.policy.policyHeroImages.imagesName.laptopPolicyHeroImage}`,
    },

    contactImages: {
        mobileContactHeroImage: `${cloudinaryFolders.contact.contactHeroImages.contactHeroImagesURL}${cloudinaryFolders.contact.contactHeroImages.imagesName.mobileContactHeroImage}`,
        tabletContactHeroImage: `${cloudinaryFolders.contact.contactHeroImages.contactHeroImagesURL}${cloudinaryFolders.contact.contactHeroImages.imagesName.tabletContactHeroImage}`,
        laptopContactHeroImage: `${cloudinaryFolders.contact.contactHeroImages.contactHeroImagesURL}${cloudinaryFolders.contact.contactHeroImages.imagesName.laptopContactHeroImage}`,

        visitOurStudioImage: `${cloudinaryFolders.contact.visitOurStudio.visitOurImagesURL}${cloudinaryFolders.contact.visitOurStudio.imagesName.visitOurStudioImage}`,
    },

    pricingImages: {
        mobilePricingHeroImage: `${cloudinaryFolders.pricing.pricingHeroImages.pricingHeroImagesURL}${cloudinaryFolders.pricing.pricingHeroImages.imagesName.mobilePricingHeroImage}`,
        tabletPricingHeroImage: `${cloudinaryFolders.pricing.pricingHeroImages.pricingHeroImagesURL}${cloudinaryFolders.pricing.pricingHeroImages.imagesName.tabletPricingHeroImage}`,
        laptopPricingHeroImage: `${cloudinaryFolders.pricing.pricingHeroImages.pricingHeroImagesURL}${cloudinaryFolders.pricing.pricingHeroImages.imagesName.laptopPricingHeroImage}`,

        traditionalPhotographyVideography: `${cloudinaryFolders.pricing.ourPricingImages.ourPricingImagesURL}${cloudinaryFolders.pricing.ourPricingImages.imagesName.traditionalPhotographyVideography}`,
        candidPhotography: `${cloudinaryFolders.pricing.ourPricingImages.ourPricingImagesURL}${cloudinaryFolders.pricing.ourPricingImages.imagesName.candidPhotography}`,
        cinematography: `${cloudinaryFolders.pricing.ourPricingImages.ourPricingImagesURL}${cloudinaryFolders.pricing.ourPricingImages.imagesName.cinematography}`, 
        candidCinematography: `${cloudinaryFolders.pricing.ourPricingImages.ourPricingImagesURL}${cloudinaryFolders.pricing.ourPricingImages.imagesName.candidCinematography}`,
        aerialDroneCoverage: `${cloudinaryFolders.pricing.ourPricingImages.ourPricingImagesURL}${cloudinaryFolders.pricing.ourPricingImages.imagesName.aerialDroneCoverage}`,
        fpvDroneCinematography: `${cloudinaryFolders.pricing.ourPricingImages.ourPricingImagesURL}${cloudinaryFolders.pricing.ourPricingImages.imagesName.fpvDroneCinematography}`,
        instantMobileReels: `${cloudinaryFolders.pricing.ourPricingImages.ourPricingImagesURL}${cloudinaryFolders.pricing.ourPricingImages.imagesName.instantMobileReels}`,
        preWeddingShoots: `${cloudinaryFolders.pricing.ourPricingImages.ourPricingImagesURL}${cloudinaryFolders.pricing.ourPricingImages.imagesName.preWeddingShoots}`,
    },

    packagesImages: {
        mobilePackageHeroImage: `${cloudinaryFolders.package.packageHeroImages.packageHeroImagesURL}${cloudinaryFolders.package.packageHeroImages.imagesName.mobilePackageHeroImage}`,
        tabletPackageHeroImage: `${cloudinaryFolders.package.packageHeroImages.packageHeroImagesURL}${cloudinaryFolders.package.packageHeroImages.imagesName.tabletPackageHeroImage}`,
        laptopPackageHeroImage: `${cloudinaryFolders.package.packageHeroImages.packageHeroImagesURL}${cloudinaryFolders.package.packageHeroImages.imagesName.laptopPackageHeroImage}`,

        budgetPackageImage: `${cloudinaryFolders.package.packageCardImages.packageCardImagesURL}${cloudinaryFolders.package.packageCardImages.imagesName.budgetPackageImage}`,
        premiumPackageImage: `${cloudinaryFolders.package.packageCardImages.packageCardImagesURL}${cloudinaryFolders.package.packageCardImages.imagesName.premiumPackageImage}`,
        luxuryPackageImage: `${cloudinaryFolders.package.packageCardImages.packageCardImagesURL}${cloudinaryFolders.package.packageCardImages.imagesName.luxuryPackageImage}`,
    }

    

}

export default allImages;