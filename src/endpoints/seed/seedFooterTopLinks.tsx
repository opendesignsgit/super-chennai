import type { Endpoint } from 'payload'

const LIVE = [
  { title: 'Overview', link: '/live-in-chennai' },
  { title: 'Cost of living', link: '/live/cost-of-living-in-chennai' },
  { title: 'Residency', link: '/live/residential-properties-in-chennai' },
  { title: 'Employment', link: '/live/employment-in-chennai' },
  { title: 'Transportation', link: '/live/transportation-in-chennai' },
  { title: 'Healthcare', link: '/live/healthcare-in-chennai' },
  { title: 'Places of worship', link: '/live/worship-in-chennai' },
  { title: 'Things to Do', link: '/visit/things-to-do-in-chennai' },
  { title: 'Neighbourhood', link: '/live/places-near-chennai' },
  { title: 'Quality of Life', link: '/live/quality-of-life-in-chennai' },
  { title: 'Future Forward', link: '/live/infrastructure-development-in-chennai' },
  { title: 'Learning Link', link: '/live/educational-institutions-in-chennai' },
]

const VISIT = [
  { title: 'Overview', link: '/visit-chennai' },
  { title: 'Accommodation', link: '/visit/hotel-accommodation-in-chennai' },
  { title: 'Restaurants', link: '/visit/restaurants-in-chennai' },
  { title: 'Things to do', link: '/visit/things-to-do-in-chennai' },
  { title: 'Places to Visit', link: '/visit/places-to-visit-in-chennai' },
  { title: 'Itinerary', link: '/visit/chennai-itinerary' },
  { title: 'Hidden Gems', link: '/visit/hidden-places-in-chennai' },
  { title: 'Shopping', link: '/visit/shopping-areas-in-chennai' },
  { title: 'Travel Tips', link: '/visit/travels-chennai' },
  { title: 'Wellness', link: '/visit/wellness-centres-in-chennai' },
  { title: 'Events', link: '/visit/events-in-chennai' },
  { title: 'Conferences', link: '/visit/conferences-in-chennai' },
]

const WORK = [
  { title: 'Overview', link: '/work-in-chennai' },
  { title: 'Business Permits', link: '/work/business-registration-in-chennai' },
  { title: 'Unicorns', link: '/work/unicorn-startups' },
  { title: 'Co-working spaces', link: '/work/coworking-space-in-chennai' },
  { title: 'Paying Guest', link: '/work/pg-in-chennai' },
  { title: 'Pay Perk', link: '/work/chennai-job-salary' },
  { title: 'Career Growth', link: '/work/job-opportunities-in-chennai' },
  { title: 'Networking', link: '/work/chennai-networks' },
  { title: 'Worklife balance', link: '/work/working-in-chennai' },
]

const INVEST = [
  { title: 'Overview', link: '/invest-in-chennai' },
  { title: 'Realestate', link: '/invest/chennai-real-estate' },
  { title: 'Franchise', link: '/invest/franchise-business-in-chennai' },
  { title: 'Startups', link: '/invest/startup-companies-in-chennai' },
  { title: 'Green Power', link: '/invest/solar-companies-in-chennai' },
  { title: 'Chill Nest', link: '/invest/retirement-in-chennai' },
  { title: 'Policy Boost', link: '/invest/government-projects-in-chennai' },
  { title: 'Apps Used In Chennai', link: '/chennai-apps' },
  { title: 'Legal Flow', link: '/invest/law-firms-in-chennai' },
  { title: 'News', link: '/invest/news-in-chennai' },
  { title: 'Events', link: '/invest/chennai-events' },
  { title: 'Exhibitions', link: '/invest/exhibitions-in-chennai' },
]

const INNOVATE = [
  { title: 'Overview', link: '/innovate-chennai' },
  { title: 'IT and Software', link: '/innovate/it-companies-in-chennai' },
  { title: 'AI', link: '/innovate/ai-companies-in-chennai' },
  { title: 'EV Mobility', link: '/innovate/ev-vehicles-in-chennai' },
  { title: 'Smart Cities', link: '/innovate/smart-city-chennai' },
  { title: 'Health Tech', link: '/innovate/health-tech-in-chennai' },
  { title: 'Robotics', link: '/innovate/robotics-in-chennai' },
  { title: 'Blockchain', link: '/innovate/blockchain-course-in-chennai' },
  { title: 'Auto Tech', link: '/innovate/autotech-chennai' },
  { title: 'Edu Tech', link: '/innovate/edutech-chennai' },
  { title: '3D Printing', link: '/innovate/3d-printing-in-chennai' },
  { title: 'AR/VR', link: '/innovate/ar-vr-companies-in-chennai' },
  { title: 'Agri Tech', link: '/innovate/agri-tech-companies-in-chennai' },
]

const VOLUNTEER = [
  { title: 'Overview', link: '/volunteer-in-chennai' },
  { title: 'Digital', link: '/volunteer-in-chennai' },
  { title: 'Events', link: '/chennai-events' },
  { title: 'Content Creators', link: '/volunteer-in-chennai' },
  { title: 'Design & Art', link: '/volunteer-in-chennai' },
  { title: 'Influencers', link: '/volunteer-in-chennai' },
  { title: 'Mentors', link: '/volunteer-in-chennai' },
]

const QUICKLINKS = [
  { title: 'About us', link: '/about-us' },
  { title: 'Events', link: '/chennai-events' },
  { title: 'FAQ', link: '/faqs' },
  { title: 'MEDIA COVERAGE', link: '/media-coverage' },
  { title: 'Chenz Quiz', link: 'https://chenzquiz.superchennai.com/' },
  { title: 'SUMMER FEST', link: 'https://summerfest.superchennai.com/' },
  { title: 'Sing Along Metro', link: '/contest/madras-day-2026-midnight-metro-ride' },
  { title: 'Contact Us', link: '/contact' },
  { title: 'Privacy Policy', link: '/privacy-policy' },
  { title: 'Refund Policy', link: '/refund-policy' },
  { title: 'Terms and Conditions', link: '/termsAndConditions' },
  { title: 'Chennai-app', link: '/chennai-apps' },
  { title: 'Conclave', link: '/chennai-conclave' },
  { title: 'Manifesto', link: '/manifesto-info' },
  { title: 'Blogs', link: '/blog' },
  { title: 'Arattai with Aruna Sairam', link: '/arattai-with-aruna-sairam/carnatic-vocalist' },
  { title: 'Arattai with Jahabar sadique', link: '/arattai-with-jahabar-sadique/chai-kings-founder' },
  { title: 'Arattai with Kamakoti', link: '/arattai-with-kamakoti/iit-madras-director' },
  { title: 'Arattai with Vivek Karunakaran', link: '/arattai-with-vivek-karunakaran/chennai-fashion-designer' },
  { title: 'Arattai with Karthik Kumar', link: '/arattai-with-karthik-kumar/actor-comedian' },
  { title: 'Gen Z Content Creator', link: '/contest/gen-z-content-creators' },
  { title: 'Arattai with Kishen Das', link: '/arattai-with-kishen-das/tamil-actor-podcaster' },
  { title: 'Kite Festival', link: '/tamil-nadu-international-kite-festival-2026-mamallapuram-chennai' },
  { title: "Let's talk chennai", link: 'https://letstalkchennai.com/' },
  { title: 'Navaratri Golu', link: '/contest/navaratri-golu' },
]

const mapGroup = (category: string, items: { title: string; link: string }[]) => ({
  category,
  links: items.map((item) => ({
    label: item.title,
    link: item.link,
  })),
})

export const TOP_SECTION_LINKS_SEED = [
  mapGroup('Live', LIVE),
  mapGroup('Visit', VISIT),
  mapGroup('Work', WORK),
  mapGroup('Invest', INVEST),
  mapGroup('Innovate', INNOVATE),
  mapGroup('Volunteer', VOLUNTEER),
  mapGroup('Quick Links', QUICKLINKS),
]

export const seedFooterTopLinksEndpoint: Endpoint = {
  path: '/seed-footer-top-links',
  method: 'post',
  handler: async (req) => {
    try {
      if (!req.user) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 })
      }

      const currentGlobal = (await req.payload.findGlobal({
        slug: 'footer',
        depth: 0,
      })) as any

      const existingSections = currentGlobal?.footerSections ?? {}

      await req.payload.updateGlobal({
        slug: 'footer',
        data: {
          footerSections: {
            ...existingSections,
            topSectionLinks: TOP_SECTION_LINKS_SEED,
          },
        } as any,
      })

      return Response.json({
        ok: true,
        seededCategories: TOP_SECTION_LINKS_SEED.length,
        totalLinks: TOP_SECTION_LINKS_SEED.reduce((sum, g) => sum + g.links.length, 0),
      })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Internal Server Error'
      return Response.json({ error: message }, { status: 500 })
    }
  },
}