import { postgresAdapter } from '@payloadcms/db-postgres'
import 'dotenv/config'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import sharp from 'sharp' // sharp-import
import { defaultLexical } from 'src/fields/defaultLexical'
import { fileURLToPath } from 'url'
import ChennaiInvestmentsBlock from './blocks/HomePage/Investments/config'
import { Ads } from './collections/Ads'
import { Articles } from './collections/Articles'
import { ArticleCategory } from './collections/Articles/option/Articlecategory'
import { ArticleTypes } from './collections/Articles/option/ArticleTypes'
import { ArticlesLandingPage } from './collections/Articles/option/CollectionPageData'
import { Languages } from './collections/Articles/option/Languages'
import { ArticleLocations } from './collections/Articles/option/loactions'
import { Categories } from './collections/Categories'
import { Contest } from './collections/Contest'
import { SabhaFoods } from './collections/Contest/Options/Food'
import { MargazhiEventCategories } from './collections/Contest/Options/MargazhiEventCategories'
import { Organizers } from './collections/Contest/Options/Organizers'
import { Venues } from './collections/Contest/Options/Venues'
import { CricketScore } from './collections/CricketScore'
import { IPLCategories } from './collections/CricketScore/options/IPLCategoriesCategories'
import { IPLLanguages } from './collections/CricketScore/options/IPLLangauge'
import { IplLocations } from './collections/CricketScore/options/IPLLocations'
import { Events } from './collections/Events'
import { eventsCategories } from './collections/Events/options/Categories'
import { Settings } from './collections/Globals/Settings'
import { ContestSettings } from './collections/GoluContest/ContestSettings'
import { GoluContest } from './collections/GoluContest/GoluContest'
import { GoluDashboardCollection } from './collections/GoluContest/GoluDashboard/golu-dashboard'
import { GoluLandingPage } from './collections/GoluContest/GoluLandingPage'
import { GoluSubmissions } from './collections/GoluContest/GoluSubmissions'
import { GoluUsers } from './collections/GoluContest/GoluUsers'
import { Participants } from './collections/GoluContest/Participants'
import { IconOfMonth } from './collections/IconOfTheMonth'
import { IconOfMonthPage } from './collections/IconOfTheMonth/Options/CollectionPageData'
import { IconMonthCategories } from './collections/IconOfTheMonth/Options/icon-month-categories'
import { Innovate } from './collections/Innovate'
import { Investments } from './collections/Investments'
import { Live } from './collections/live'
import { Media } from './collections/Media'
import { Neighbourhood } from './collections/Neighbourhoods/Neighbourhoods'
import { NeighbourhoodCategories } from './collections/Neighbourhoods/options/businessCategories'
import { ChennaiNeighbourhoodlocations } from './collections/Neighbourhoods/options/locations'
import { NeighbourhoodSubCategories } from './collections/Neighbourhoods/options/NeighbourhoodSubCategories'
import { NeighbourhoodTags } from './collections/Neighbourhoods/options/NeighbourhoodTags'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Properties } from './collections/Properties'
import ContactMessages from './collections/Properties/forms/ContacctProperties'
import { Amenities } from './collections/Properties/options/Amenities'
import { BhkTypes } from './collections/Properties/options/BhkTypes'
import { Locations } from './collections/Properties/options/Locations'
import { PropertyLocations } from './collections/Properties/options/propertyLocation'
import { PropertyTypes } from './collections/Properties/options/PropertyTypes'
import { EventFormFields } from './collections/RegistrationSettings/options/EventFormFields'
import { RegistrationSettings } from './collections/RegistrationSettings/RegistrationSettings'
import InvestmentCategoriesCollection from './collections/RelationSchema/Investments/Investments'
import VisitCategoryCollection from './collections/RelationSchema/main-pages/visit-page/visit-catogory/schema'
import SocialReelsCollection from './collections/RelationSchema/SocialReels/SocialReels'
import VolunteerSlidesCollection from './collections/RelationSchema/Volunteer/Volunteer'
import { SuperchennaiContests } from './collections/SuperchennaiContests'
import { trendingChennai } from './collections/trendingChennai'
import { trendingEventsCategories } from './collections/trendingChennai/options/TrendingCategories'
import { TrendingLanguages } from './collections/trendingChennai/options/TrendingLangauge'
import { trendinglocations } from './collections/trendingChennai/options/TrendingLocations'
import { Users } from './collections/Users'
import { VisitDetails } from './collections/VisitDetails'
import { Visits } from './collections/Visits'
import { Volunteer } from './collections/Volunteer'
import { WhatsApChennai } from './collections/WhatsupChennai'
import { WhatsAppChennaiLocations } from './collections/WhatsupChennai/Options/WhatsAppChennaiLocations'
import { work } from './collections/Work'
import { verifyOTP } from './endpoints/verifyOTP'
import Footer from './Footer/config'
import { Header } from './Header/config'
import { plugins } from './plugins'
import { getServerSideURL } from './utilities/getURL'
import { EventRegistrationSubmissions } from './collections/RegistrationSettings/EventRegistrationSubmissions'
import { RegistrationDashboardCollection } from './collections/RegistrationSettings/RegistrationDashboardCollection'
import { seedCuisineBlockEndpoint } from './endpoints/seed/helthCare'
import { seedRestaurantsBlockEndpoint } from './endpoints/seed/seedRestaurantsBlock'
import { seedFooterTopLinksEndpoint } from './endpoints/seed/seedFooterTopLinks'
import { seedSearchIndexEndpoint } from './endpoints/seed/seedSearchIndex'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    components: {
      beforeLogin: ['@/components/BeforeLogin'],
      beforeDashboard: ['@/components/BeforeDashboard'],
      views: {},
      graphics: {
        Logo: '@/components/admin/AdminLogo',
        Icon: '@/components/admin/AdminIcon',
      },
    },

    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  editor: defaultLexical,
  db: postgresAdapter({
    pool: {
      max:10,
      connectionString: process.env.DATABASE_URI,
      connectionTimeoutMillis: 120000,
      idleTimeoutMillis: 120000,
    },
    // push: false,
  }),

  collections: [
    Pages,
    Posts,
    Media,
    Categories,
    Users,
    Visits,
    work,
    Events,
    Investments,
    Live,
    Volunteer,
    Innovate,
    VisitDetails,
    VolunteerSlidesCollection,
    SocialReelsCollection,
    InvestmentCategoriesCollection,
    VisitCategoryCollection,
    Properties,
    BhkTypes,
    PropertyTypes,
    Locations,
    Amenities,
    ContactMessages,
    PropertyLocations,
    eventsCategories,
    SuperchennaiContests,

    Contest,
    Organizers,
    Venues,
    MargazhiEventCategories,
    SabhaFoods,
    Articles,
    Ads,
    ArticleTypes,
    ArticleLocations,
    ArticleCategory,
    Languages,

    //########## NEIGHBOURHOODS ##############

    Neighbourhood,
    NeighbourhoodCategories,
    NeighbourhoodSubCategories,
    NeighbourhoodTags,
    ChennaiNeighbourhoodlocations,

    // ######### TRENDING CHENNAI #############

    trendingChennai,
    trendinglocations,
    trendingEventsCategories,
    TrendingLanguages,
    CricketScore,
    IPLCategories,
    IplLocations,
    IPLLanguages,

    //####### ICON OFTHE MONTH ##################

    IconOfMonth,
    IconMonthCategories,

    WhatsApChennai,
    WhatsAppChennaiLocations,

    //############## GLOU CONTEST#################

    GoluSubmissions,
    GoluUsers,
    Participants,
    GoluDashboardCollection,
    GoluContest,

    //######### GENTRAL EMAIL SETTINGS @###########

    EventRegistrationSubmissions,
    RegistrationSettings,
    EventFormFields,
    RegistrationDashboardCollection,
  ],

  //######### CUSTOME END POINT  ###################

  endpoints: [
    {
      path: '/verify-otp',
      method: 'post',
      handler: verifyOTP,
    },
    seedCuisineBlockEndpoint,
    seedRestaurantsBlockEndpoint,
    seedFooterTopLinksEndpoint,
    seedSearchIndexEndpoint
  ],

  // #################################################################################
  // ################## DONT TOCH THIS PART MODIFIED BY OPEN DESIGN  #################
  // #################################################################################

  cors: [
    'https://www.superchennai.com',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:3000',
    getServerSideURL(),
  ].filter(Boolean),
  globals: [
    Header,
    Footer,
    IconOfMonthPage,
    ArticlesLandingPage,
    Settings,
    ContestSettings,
    GoluLandingPage,
  ],
  blocks: [ChennaiInvestmentsBlock],
  plugins: [...plugins],
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        if (req.user) return true
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${process.env.CRON_SECRET}`
      },
    },
    tasks: [],
  },
})
