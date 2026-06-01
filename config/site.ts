import { Dumbbell, Activity, Heart, Users } from "lucide-react";

export const siteConfig = {
    name: "IRON VERSE RAIPUR",
    description: "Raipur's premium fitness destination. We help you transform your body with expert training, CrossFit, and world-class equipment.",
    url: "https://iron-verse.in",
    ogImage: "https://iron-verse.in/og.jpg",
    links: {
        twitter: "https://twitter.com/ironverseindia",
        github: "https://github.com/ironverse",
        instagram: "https://instagram.com/ironverseindia",
        youtube: "https://youtube.com/ironverseindia",
    },
    nav: [
        { label: "Gym Floor", href: "#lab" },
        { label: "Classes", href: "#programs" },
        { label: "Packages", href: "#membership" },
        { label: "Contact Us", href: "#contact" },
    ],
    hero: {
        badge: "Premium Gym in Raipur",
        title: {
            first: "Transform Your",
            second: "Physique", 
        },
        description: "Join Raipur's most energetic fitness community. Get access to imported equipment, CrossFit training, certified trainers, and customized diet plans.",
        cta: {
            primary: "View Packages",
            primaryHref: "#membership",
            secondary: "Book Free Trial",
            secondaryHref: "#contact",
        },
        stats: [
            "CROSSFIT & YOGA",
            "STEAM & MASSAGE",
            "FREE DIET CHART",
        ],
        visual: {
            src: "/images/hero-visual.png",
            alt: "Iron Verse Gym Facility Raipur",
        }
    },
    features: {
        badge: "Why Join Us",
        title: {
            first: "Everything You Need For",
            second: "Guaranteed Results",
        },
        items: [
            {
                title: "Personal Training",
                description: "Certified trainers to guide your form, push your limits, and ensure you get maximum results.",
                icon: Dumbbell,
            },
            {
                title: "CrossFit & Functional",
                description: "Dedicated CrossFit zones with kettlebells, ropes, and tyres to build true athletic strength.",
                icon: Activity,
            },
            {
                title: "Steam & Massage",
                description: "Relax your muscles after an intense workout with our premium steam bath and massage facility.",
                icon: Heart,
            },
            {
                title: "Zumba & Yoga",
                description: "Join our energetic group classes. Perfect for weight loss and improving flexibility.",
                icon: Users,
            },
        ],
    },
    lab: {
        badge: "Our Facility",
        title: "The Gym Floor",
        description: "Explore our spacious, clean, and fully air-conditioned fitness center in Shankar Nagar, designed for the best workout experience.",
        cards: [
            {
                title: "Heavy Weights",
                label: "Strength Zone",
                imageSrc: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop",
                className: "md:col-span-8 md:row-span-2 min-h-[300px] md:min-h-0",
                priority: true,
            },
            {
                title: "Treadmills & Ellipticals",
                label: "Cardio Section",
                imageSrc: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
                className: "md:col-span-4",
            },
            {
                title: "Steam Bath",
                label: "Recovery",
                imageSrc: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1470&auto=format&fit=crop",
                className: "md:col-span-4",
            },
            {
                title: "Crossfit & Stretching",
                label: "Functional",
                imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1470&auto=format&fit=crop",
                className: "md:col-span-12",
            },
        ],
    },
    membership: {
        title: "Membership",
        highlight: "Packages",
        description: "Affordable plans for everyone. Pay upfront with Cash, UPI, or Card at the front desk. Ask about our Couple and Student Discounts!",
        tiers: [
            {
                title: "1 Month",
                price: "₹2,500",
                features: [
                    "Full Gym Access",
                    "Free Diet Chart",
                    "Locker Room Access",
                    "General Training",
                ],
                delay: 0.1,
            },
            {
                title: "3 Months (Pro)",
                price: "₹6,500",
                recommended: true,
                features: [
                    "All 1 Month Features",
                    "Save ₹1,000",
                    "1 Free PT Session",
                    "Steam Bath Access",
                ],
                delay: 0.2,
            },
            {
                title: "1 Year (VIP)",
                price: "₹18,000",
                features: [
                    "Save ₹12,000 (Best Value)",
                    "Unlimited Steam Bath",
                    "Weekly Diet Updates",
                    "Free Zumba & Yoga Classes",
                    "5 Free PT Sessions",
                    "Freeze Option Available",
                ],
                delay: 0.3,
            },
        ],
    },
    footer: {
        description: "Raipur's ultimate destination for body transformation, strength, and wellness.",
        contact: {
            location: "VIP Road, Shankar Nagar, Raipur, Chhattisgarh",
            email: "contact@ironverse.in",
            phone: "+91 98765 43210",
        },
        status: "Open: Mon-Sat 5AM-11PM, Sun 7AM-12PM",
        capacity_note: "Join the fastest growing fitness community today.",
        bottom_links: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" },
            { label: "Gym Rules", href: "#" },
        ],
    },
};
