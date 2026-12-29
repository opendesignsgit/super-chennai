import type { CollectionConfig } from 'payload'
import { slugField } from 'src/fields/slug'
import { hero } from 'src/heros/config'
import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'
import { CricketScoreBlock } from '@/blocks/HomePage/CricketScoreBlock/config'
import { TrendingChennaiSlider } from '@/blocks/HomePage/TrendingChennaiSlider/config'
import SecondSectionBlock from '@/blocks/HomePage/WelcomeSction/config'
import { AboutFoundationsBlock } from '@/blocks/InnerPage/AboutPage/AboutFoundations/config'
import { AboutIntroBlock } from '@/blocks/InnerPage/AboutPage/AboutIntroBlock/config'
import { AboutNammaChennaiBlock } from '@/blocks/InnerPage/AboutPage/AboutNammaChennaiSection/config'
import { VisionMissionBlock } from '@/blocks/InnerPage/AboutPage/AboutVissionMisson/config'
import { NammaStoriesGenZStageBlock } from '@/blocks/GenzContentCreatorPage/ChennaiThisYourStage/config'
import { ContactSalesFormBlock } from '@/blocks/GenzContentCreatorPage/ContactSalesFormGenz/config'
import { HowToJoinTimelineBlock } from '@/blocks/GenzContentCreatorPage/HowToJoinTimelineBlock/config'
import { WhyJoinSuperChennaiBlock } from '@/blocks/GenzContentCreatorPage/WhyJoinSuperChennaiBlock/config'
import { Chezquizz } from '@/blocks/HomePage/Chenzquizz/config'
import { AboutWelcomeSuperChennaiBlockNew } from '@/blocks/InnerPage/AboutPage/AboutWelcomeSuperChennai/config'
import { AboutWhyChennaiBlock } from '@/blocks/InnerPage/AboutPage/AboutWhyChennai/config'
import { ArrataiContent } from '@/blocks/InnerPage/ArattaiContent/config'
import { ArrataiGalleryBlock } from '@/blocks/InnerPage/ArticleImageCarosel/config'
import { CarRallyBlock } from '@/blocks/InnerPage/CarRallyPage/config'
import { SuperChennaiQuizBlock } from '@/blocks/InnerPage/Chennai-Quiz/config'
import { ChennaiAppsBlock } from '@/blocks/InnerPage/ChennaiApps/config'
import { ConclaveAboutBlock } from '@/blocks/InnerPage/ConclavePage/ConclaveAboutBlock/config'
import { ConclaveAgendaBlock } from '@/blocks/InnerPage/ConclavePage/ConclaveAgendaBlock/config'
import { ConclaveCtaBlock } from '@/blocks/InnerPage/ConclavePage/ConclaveCtaBlock/config'
import { ConclaveFivePillarsBlock } from '@/blocks/InnerPage/ConclavePage/ConclaveFivePillarsBlock/config'
import { ConclaveGalleryBlock } from '@/blocks/InnerPage/ConclavePage/ConclaveGalleryBlock/config'
import { ConclavePartnersBlock } from '@/blocks/InnerPage/ConclavePage/ConclavePartnersBlock/config'
import { ConclaveSpeakersBlock } from '@/blocks/InnerPage/ConclavePage/ConclaveSpeakersBlock/config'
import { ConclaveSuperChennaiBlock } from '@/blocks/InnerPage/ConclavePage/ConclaveSuperchennaiBlock/config'
import { ContactBlock } from '@/blocks/InnerPage/ContactPage/config'
import { FaqSectionBlock } from '@/blocks/InnerPage/FAQPage/config'
import { AIArtChallengeBlock } from '@/blocks/InnerPage/SharedBlocks/AIArtChallengeBlock/config'
import { BecomeVolunteerAltBlock } from '@/blocks/InnerPage/SharedBlocks/BecameAVounteer/config'
import { BecomeAVolunteerBlock } from '@/blocks/InnerPage/SharedBlocks/BecomeAVolunteer/config'
import { BenefitSectionsBlock } from '@/blocks/InnerPage/SharedBlocks/BenefitSection/config'
import { ChennaiNeighbourhoodBlock } from '@/blocks/InnerPage/SharedBlocks/ChennaiNeighbourhood/config'
import { EventsList2026Block } from '@/blocks/InnerPage/SharedBlocks/ContentList/config'
import { MediaHighlightsGalleryBlock } from '@/blocks/InnerPage/SharedBlocks/ContestMediaHighlightsGalleryBlock/config'
import { GallerySliderWithPopupBlock } from '@/blocks/InnerPage/SharedBlocks/GallerySliderWithPopup/config'
import { HealthCareHospitalsBlock } from '@/blocks/InnerPage/SharedBlocks/HealthCareHospitals/config'
import { ImagewithContent } from '@/blocks/InnerPage/SharedBlocks/ImagewithContent/config'
import { ImageWithoutContentBlock } from '@/blocks/InnerPage/SharedBlocks/ImageWithoutContent/config'
import { InnerPageHeroBannerBlock } from '@/blocks/InnerPage/SharedBlocks/InnerPageBanner/config'
import { InnerPageHeroBannerAltBlock } from '@/blocks/InnerPage/SharedBlocks/InnerPageBannerWithLink/config'
import { InnerPageSliderBlock } from '@/blocks/InnerPage/SharedBlocks/InnerPageSlider/config'
import { IntroPinkTextWithContentBlock } from '@/blocks/InnerPage/SharedBlocks/IntroPinkTextWithContent/config'
import { InvestChennaiReasonsAltBlock } from '@/blocks/InnerPage/SharedBlocks/InvestChennaiReasonsAlt/config'
import { ChenzInvest2026Block } from '@/blocks/InnerPage/SharedBlocks/InvestSliderWithTab/config'
import { KiteFestivalAboutBlock } from '@/blocks/InnerPage/SharedBlocks/KiteFestivalAboutBlock/config'
import { KiteFestivalHighlightsBlock } from '@/blocks/InnerPage/SharedBlocks/KiteFestivalHighlights/config'
import { KiteFestivalNewFaqBlock } from '@/blocks/InnerPage/SharedBlocks/KiteFestivalNewFaq/config'
import { KiteFestivalHeroBlock } from '@/blocks/InnerPage/SharedBlocks/KiteHeader/config'
import { LearningLivePageBlock } from '@/blocks/InnerPage/SharedBlocks/LearningLivePage/config'
import { LeftImageRightSectionBlock } from '@/blocks/InnerPage/SharedBlocks/LeftImageRightSection/config'
import { LetsTalkChennaiBlock } from '@/blocks/InnerPage/SharedBlocks/LetsTalkChennai/config'
import { LiveDetailImageBlock } from '@/blocks/InnerPage/SharedBlocks/LiveDetailImageBlock/config'
import { ChennaiLivingSectionBlock } from '@/blocks/InnerPage/SharedBlocks/LiveSplitImageFeatureBlock/config'
import { InfraBoom2026Block } from '@/blocks/InnerPage/SharedBlocks/ManifestoReport/config'
import { ManifestoSectionBlock } from '@/blocks/InnerPage/SharedBlocks/ManifestoSection/config'
import { MediaCoverageBlockMainPage } from '@/blocks/InnerPage/SharedBlocks/MediaCoverageBlockMainPage/config'
import { MetroExperienceBlock } from '@/blocks/InnerPage/SharedBlocks/MetroExperience/config'
import { MetroGuidelinesBlock } from '@/blocks/InnerPage/SharedBlocks/MetroGuidelines/config'
import { MetroMadrasBlock } from '@/blocks/InnerPage/SharedBlocks/MetroMadrasBlock/config'
import { MetroRegistrationBlock } from '@/blocks/InnerPage/SharedBlocks/MetroRegistration/config'
import { MetroTheDetailsBlock } from '@/blocks/InnerPage/SharedBlocks/MetroTheDetails/config'
import { ModalFormPopupBlock } from '@/blocks/InnerPage/SharedBlocks/ModalFormPopuP/config'
import { NammaStoriesNewsArticleBlock } from '@/blocks/InnerPage/SharedBlocks/NammaStoriesTabSection/config'
import { NammaStoriesVideosBlock } from '@/blocks/InnerPage/SharedBlocks/NammaStoriesVideos/config'
import { PlacesSectionBlock } from '@/blocks/InnerPage/SharedBlocks/PlaceofWorship/config'
import { QualityOfLifeBlock } from '@/blocks/InnerPage/SharedBlocks/QualityOfLife/config'
import { RestaurantsBlock } from '@/blocks/InnerPage/SharedBlocks/RestaurantsSection/config'
import { EventClosedNoticeBlock } from '@/blocks/InnerPage/SharedBlocks/SummerClipsPhtography/SummerClipsEventsClosed/config'
import { TableSectionBlock } from '@/blocks/InnerPage/SharedBlocks/TableSection/config'
import { ThingsToDoBlock } from '@/blocks/InnerPage/SharedBlocks/ThingsToDo/config'
import { TvCommercials2026Block } from '@/blocks/InnerPage/SharedBlocks/TVCommercials/config'
import { VisitDetailSectionsBlock } from '@/blocks/InnerPage/SharedBlocks/VisitDetailSections/config'
import { VisitImageListSectionBlock } from '@/blocks/InnerPage/SharedBlocks/VisitImageListSection/config'
import { VisitWellnessSectionBlock } from '@/blocks/InnerPage/SharedBlocks/VisitWellness/config'
import { WorkNetworkSectionBlock } from '@/blocks/InnerPage/SharedBlocks/WorkNetworkSection/config'
import { WorkPageImageSectionBlock } from '@/blocks/InnerPage/SharedBlocks/WorkPageImageSection/config'
import { InnovateInfoSectionBlock } from '@/blocks/InnovatePage/MainPage/InnovateInfoSection/config'
import { InnovatePageSliderBlock } from '@/blocks/InnovatePage/MainPage/InnovateMainPageSlider/config'
import { InvestPageBorderSection } from '@/blocks/InvestPageBorderSection/config'
import { InvestPageSliderBlock } from '@/blocks/InvestPageSlider/config'
import { InvestPageTabBlock } from '@/blocks/InvestPageTabSection/config'
import liveIntrorSection from '@/blocks/MainPages/SharedBlocks/IntroTextWithImage/config'
import TextHoverImageSection from '@/blocks/MainPages/Work/Works/config'
import { PopupBannerBlock } from '@/blocks/Popup/config'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import ContentZoneCarousel from 'src/blocks/HomePage/ContentZoneCarousel/config'
import EventsCalendarBlock from 'src/blocks/HomePage/EventsCalendar/config'
import { ExploreBlock } from 'src/blocks/HomePage/Explore/config'
import { FunChennaiBlock } from 'src/blocks/HomePage/funChennai/config'
import { GlobalSearchBlock } from 'src/blocks/HomePage/GlobalSearch/config'
import Infography from 'src/blocks/HomePage/infography/config'
import ChennaiInvestmentsBlock from 'src/blocks/HomePage/Investments/config'
import { socialReelSlider } from 'src/blocks/HomePage/SocialChennai/config'
import { StartupChennaiBlock } from 'src/blocks/HomePage/StartupChennai/config'
import TwoColumnFeatureBlock from 'src/blocks/HomePage/TwoColumnFeatureBlock/config'
import Utilities from 'src/blocks/HomePage/Utilities/config'
import BecameAVolunteerBlock from 'src/blocks/HomePage/Volunteer/config'
import HotelsInChennaiBlock from 'src/blocks/InnerPage/SharedBlocks/ZigZagContent/config'
import investmentCategoryListBlock from 'src/blocks/MainPages/Invest/InvestCategory/config'
import ChennaiLifeEssentialSection from 'src/blocks/MainPages/Live/ChennaiLifeEssentials/config'
import mainPageBannerBlock from 'src/blocks/MainPages/SharedBlocks/Banner/config'
import { FormPopup } from 'src/blocks/MainPages/SharedBlocks/FormPopup/config'
import IntroTextBlock from 'src/blocks/MainPages/SharedBlocks/IntroText/config'
import VisitCategory from 'src/blocks/MainPages/Visit/VisitCategory/config'
import volunteerBecameListBlock from 'src/blocks/MainPages/Volunteer/Volunteers/config'
import HeroSlider from 'src/blocks/PageBanners/Home/config'
import { ChennaiNeighbourhoodBlock } from '@/blocks/InnerPage/SharedBlocks/ChennaiNeighbourhood/config'
import { QualityOfLifeBlock } from '@/blocks/InnerPage/SharedBlocks/QualityOfLife/config'
import { VisitWellnessSectionBlock } from '@/blocks/InnerPage/SharedBlocks/VisitWellness/config'
import { ContactBlock } from '@/blocks/InnerPage/ContactPage/config'
import { ChennaiAppsBlock } from '@/blocks/InnerPage/ChennaiApps/config'
import { PlacesSectionBlock } from '@/blocks/InnerPage/SharedBlocks/PlaceofWorship/config'
import { LearningLivePageBlock } from '@/blocks/InnerPage/SharedBlocks/LearningLivePage/config'
import { ChenzInvest2026Block } from '@/blocks/InnerPage/SharedBlocks/InvestSliderWithTab/config'
import { EventsList2026Block } from '@/blocks/InnerPage/SharedBlocks/ContentList/config'
import { InfraBoom2026Block } from '@/blocks/InnerPage/SharedBlocks/ManifestoReport/config'
import { TvCommercials2026Block } from '@/blocks/InnerPage/SharedBlocks/TVCommercials/config'
import { MediaCoverageBlockMainPage } from '@/blocks/InnerPage/SharedBlocks/MediaCoverageBlockMainPage/config'
import { MetroMadrasBlock } from '@/blocks/InnerPage/SharedBlocks/MetroMadrasBlock/config'
import { MetroTheDetailsBlock } from '@/blocks/InnerPage/SharedBlocks/MetroTheDetails/config'
import { MetroExperienceBlock } from '@/blocks/InnerPage/SharedBlocks/MetroExperience/config'
import { MetroGuidelinesBlock } from '@/blocks/InnerPage/SharedBlocks/MetroGuidelines/config'
import { MetroRegistrationBlock } from '@/blocks/InnerPage/SharedBlocks/MetroRegistration/config'
import { ManifestoSectionBlock } from '@/blocks/InnerPage/SharedBlocks/ManifestoSection/config'
import { KiteFestivalAboutBlock } from '@/blocks/InnerPage/SharedBlocks/KiteFestivalAboutBlock/config'
import { KiteFestivalHighlightsBlock } from '@/blocks/InnerPage/SharedBlocks/KiteFestivalHighlights/config'
import { KiteFestivalHeroBlock } from '@/blocks/InnerPage/SharedBlocks/KiteHeader/config'
import { KiteFestivalNewFaqBlock } from '@/blocks/InnerPage/SharedBlocks/KiteFestivalNewFaq/config'
import { EventRegistrationFormBlock } from '../RegistrationSettings/blocks/EventRegistrationForm/config'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { VideoBlock } from '@/blocks/VideoBlock/config'
import { NammaStoriesVideosBlock } from '@/blocks/InnerPage/SharedBlocks/NammaStoriesVideos/config'
import { EventClosedNoticeBlock } from '@/blocks/InnerPage/SharedBlocks/SummerClipsPhtography/SummerClipsEventsClosed/config'
import { NammaStoriesNewsArticleBlock } from '@/blocks/InnerPage/SharedBlocks/NammaStoriesTabSection/config'
import { CarRallyBlock } from '@/blocks/InnerPage/CarRallyPage/config'
import { NammaStoriesGenZStageBlock } from '@/blocks/GenzContentCreatorPage/ChennaiThisYourStage/config'
import { WhyJoinSuperChennaiBlock } from '@/blocks/GenzContentCreatorPage/WhyJoinSuperChennaiBlock/config'
import { HowToJoinTimelineBlock } from '@/blocks/GenzContentCreatorPage/HowToJoinTimelineBlock/config'
import { ContactSalesFormBlock } from '@/blocks/GenzContentCreatorPage/ContactSalesFormGenz/config'
import { SuperChennaiQuizBlock } from '@/blocks/InnerPage/Chennai-Quiz/config'
import { MediaHighlightsGalleryBlock } from '@/blocks/InnerPage/SharedBlocks/ContestMediaHighlightsGalleryBlock/config'
import { AIArtChallengeBlock } from '@/blocks/InnerPage/SharedBlocks/AIArtChallengeBlock/config'
import { LetsTalkChennaiBlock } from '@/blocks/InnerPage/SharedBlocks/LetsTalkChennai/config'
import { BecomeAVolunteerBlock } from '@/blocks/InnerPage/SharedBlocks/BecomeAVolunteer/config'
import { LiveDetailImageBlock } from '@/blocks/InnerPage/SharedBlocks/LiveDetailImageBlock/config'
import { ArrataiGalleryBlock } from '@/blocks/InnerPage/ArticleImageCarosel/config'
import { ArrataiContent } from '@/blocks/InnerPage/ArattaiContent/config'
import { Chezquizz } from '@/blocks/HomePage/Chenzquizz/config'
import { InnerPageHeroBannerAltBlock } from '@/blocks/InnerPage/SharedBlocks/InnerPageBannerWithLink/config'
import { RestaurantsBlock } from '@/blocks/InnerPage/SharedBlocks/RestaurantsSection/config'
import { ModalFormPopupBlock } from '@/blocks/InnerPage/SharedBlocks/ModalFormPopuP/config'
import { VisitDetailSectionsBlock } from '@/blocks/InnerPage/SharedBlocks/VisitDetailSections/config'
import { BecomeVolunteerAltBlock } from '@/blocks/InnerPage/SharedBlocks/BecameAVounteer/config'
import { InvestChennaiReasonsAltBlock } from '@/blocks/InnerPage/SharedBlocks/InvestChennaiReasonsAlt/config'
// import { KiteFestivalFAQBlock } from '@/blocks/InnerPage/SharedBlocks/KiteFestivalFAQSection/config'
// import { ChennaiAppsBlock } from '@/blocks/InnerPage/ChennaiApps/config'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },

  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: '🌐 Home Builder ',
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'pages',
          req,
        })

        return path
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [
                ExploreBlock,
                FunChennaiBlock,
                StartupChennaiBlock,
                ChennaiInvestmentsBlock,
                socialReelSlider,
                BecameAVolunteerBlock,
                EventsCalendarBlock,
                HeroSlider,
                Chezquizz,
                VisitCategory,
                HotelsInChennaiBlock,
                volunteerBecameListBlock,
                mainPageBannerBlock,
                IntroTextBlock,
                Infography,
                TwoColumnFeatureBlock,
                Utilities,
                ContentZoneCarousel,
                liveIntrorSection,
                ChennaiLifeEssentialSection,
                investmentCategoryListBlock,
                TextHoverImageSection,
                TrendingChennaiSlider,
                SecondSectionBlock,
                CricketScoreBlock,
                ConclaveSuperChennaiBlock,
                ConclaveAboutBlock,
                ConclaveAgendaBlock,
                ConclaveSpeakersBlock,
                ConclaveFivePillarsBlock,
                ConclaveCtaBlock,
                ConclavePartnersBlock,
                ConclaveGalleryBlock,
                InnerPageHeroBannerBlock,
                InnerPageHeroBannerAltBlock,
                FaqSectionBlock,
                AboutIntroBlock,
                AboutWelcomeSuperChennaiBlockNew,
                VisionMissionBlock,
                AboutFoundationsBlock,
                AboutNammaChennaiBlock,
                AboutWhyChennaiBlock,
                InvestPageBorderSection,
                InvestPageTabBlock,
                InvestPageSliderBlock,
                InnovatePageSliderBlock,
                InnovateInfoSectionBlock,
                ImagewithContent,
                ImageWithoutContentBlock,
                TableSectionBlock,
                InnerPageSliderBlock,            
                GallerySliderWithPopupBlock,
                LeftImageRightSectionBlock,
                BenefitSectionsBlock,              
                IntroPinkTextWithContentBlock,
                VisitImageListSectionBlock,
                WorkNetworkSectionBlock,
                WorkPageImageSectionBlock,
                HealthCareHospitalsBlock,
                RestaurantsBlock,
                ModalFormPopupBlock,
                VisitDetailSectionsBlock,
                BecomeVolunteerAltBlock,
                InvestChennaiReasonsAltBlock,
                ChennaiMapModalBlock,
                ChennaiLivingSectionBlock,
                ThingsToDoBlock,
                ChennaiNeighbourhoodBlock,
                QualityOfLifeBlock,
                VisitWellnessSectionBlock,
                ContactBlock,              
                ChennaiAppsBlock,
                PlacesSectionBlock,
                LearningLivePageBlock,
                ChenzInvest2026Block,
                InfraBoom2026Block,
                ManifestoSectionBlock,
                TvCommercials2026Block,
                MediaCoverageBlockMainPage,
                MetroMadrasBlock,
                MetroTheDetailsBlock,
                MetroExperienceBlock,
                MetroGuidelinesBlock,
                MetroRegistrationBlock,
                KiteFestivalHeroBlock,
                KiteFestivalAboutBlock,
                KiteFestivalHighlightsBlock,
                KiteFestivalNewFaqBlock,
                EventsList2026Block,
                NammaStoriesVideosBlock,
                NammaStoriesNewsArticleBlock,
                EventClosedNoticeBlock,
                CarRallyBlock,
                NammaStoriesGenZStageBlock,
                WhyJoinSuperChennaiBlock,
                HowToJoinTimelineBlock,
                ContactSalesFormBlock,
                SuperChennaiQuizBlock,
                MediaHighlightsGalleryBlock,
                AIArtChallengeBlock,
                ArrataiContent,
                ArrataiGalleryBlock,
                GlobalSearchBlock,
                PopupBannerBlock,
                FormPopup,
                LetsTalkChennaiBlock,
                BecomeAVolunteerBlock,
                LiveDetailImageBlock,
                // Banner,
                // Code,
                // MediaBlock,
                // introTextBlock,
                // DetailsBlock,
                // AwardsBlock,
                // InspiresBlock,
                // socialReelSlider,
                // BecameAVolunteerBlock,
                // FeatureListBlock,
                // NaturalsBlock,
                // IconofMonthGallerySliderBlock,
              ],
              admin: {
                initCollapsed: true,
              },
            },
            {
              name: 'content',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                    BlocksFeature({
                      blocks: [
                        VideoBlock,
                        EventRegistrationFormBlock,
                        ExploreBlock,
                        FunChennaiBlock,
                        StartupChennaiBlock,
                        ChennaiInvestmentsBlock,
                        socialReelSlider,
                        BecameAVolunteerBlock,
                        EventsCalendarBlock,
                        HeroSlider,
                        Chezquizz,
                        //###### INNER BLOCKS #############
                        VisitCategory,
                        HotelsInChennaiBlock,
                        volunteerBecameListBlock,
                        // REUSABLE BLOCK
                        // RESUSABLE BLOCK NEW #####################
                        mainPageBannerBlock,
                        IntroTextBlock,

                        Infography,
                        TwoColumnFeatureBlock,
                        Utilities,
                        ContentZoneCarousel,
                        // SpotlightGallery,
                        // AllEvents,
                        liveIntrorSection,
                        ChennaiLifeEssentialSection,
                        investmentCategoryListBlock,
                        // innovateSlider,
                        TextHoverImageSection,
                        // TRENDINGCHENNAI@#########
                        TrendingChennaiSlider,
                        SecondSectionBlock,

                        CricketScoreBlock,
                        // Conclave Pages
                        ConclaveSuperChennaiBlock,
                        ConclaveAboutBlock,
                        ConclaveAgendaBlock,
                        ConclaveSpeakersBlock,
                        ConclaveFivePillarsBlock,
                        ConclaveCtaBlock,
                        ConclavePartnersBlock,
                        ConclaveGalleryBlock,
                        // Conclave Pages
                        // InnerPageBanner,
                        InnerPageHeroBannerBlock,
                        InnerPageHeroBannerAltBlock,
                        // Faq Page
                        FaqSectionBlock,
                        // Faq Page
                        // About Page
                        AboutIntroBlock,
                        AboutWelcomeSuperChennaiBlockNew,
                        // AboutWelcomeSuperChennaiBlock,
                        VisionMissionBlock,
                        AboutFoundationsBlock,
                        AboutNammaChennaiBlock,
                        AboutWhyChennaiBlock,
                        // About Page
                        // InvestPages,
                        InvestPageBorderSection,
                        InvestPageTabBlock,
                        InvestPageSliderBlock,
                        // InvestPages,
                        InnovatePageSliderBlock,
                        InnovateInfoSectionBlock,
                        ImagewithContent,
                        ImageWithoutContentBlock,
                        TableSectionBlock,
                        InnerPageSliderBlock,
                        // common blocks
                        GallerySliderWithPopupBlock,
                        LeftImageRightSectionBlock,
                        BenefitSectionsBlock,
                        // BenefitSectionsRoseBlock,
                        IntroPinkTextWithContentBlock,
                        VisitImageListSectionBlock,
                        WorkNetworkSectionBlock,
                        WorkPageImageSectionBlock,
                        // HealthcareInChennaiBlock,
                        // ChennaiHealthCareSectionBlock,
                        // EyeHospitalsBlock,

                        // -------------Live Detail Page Section
                        HealthCareHospitalsBlock,
                        RestaurantsBlock,
                        ModalFormPopupBlock,
                        VisitDetailSectionsBlock,
                        BecomeVolunteerAltBlock,

                        InvestChennaiReasonsAltBlock,

                        ChennaiMapModalBlock,
                        ChennaiLivingSectionBlock,
                        ThingsToDoBlock,
                        ChennaiNeighbourhoodBlock,
                        QualityOfLifeBlock,
                        // -------------Live Detail Page Section

                        // -------------Visit Detail Page Section

                        VisitWellnessSectionBlock,
                        // -------------Visit Detail Page Section

                        ContactBlock,
                        // ChennaiAppsBlock,
                        ChennaiAppsBlock,
                        PlacesSectionBlock,
                        LearningLivePageBlock,
                        ChenzInvest2026Block,

                        // Manifesto Page
                        InfraBoom2026Block,
                        ManifestoSectionBlock,
                        // Manifesto Page
                        TvCommercials2026Block,
                        MediaCoverageBlockMainPage,
                        //------------------Singe Alone Metro page
                        MetroMadrasBlock,
                        MetroTheDetailsBlock,
                        MetroExperienceBlock,
                        MetroGuidelinesBlock,
                        MetroRegistrationBlock,
                        //------------------Singe Alone Metro page

                        //------------------Kite Festival Page

                        KiteFestivalHeroBlock,
                        KiteFestivalAboutBlock,
                        KiteFestivalHighlightsBlock,
                        KiteFestivalNewFaqBlock,
                        ArrataiContent,
                        ArrataiGalleryBlock,

                        // contest-sections

                        EventsList2026Block,

                        NammaStoriesVideosBlock,
                        NammaStoriesNewsArticleBlock,
                        EventClosedNoticeBlock,

                        CarRallyBlock,
                        NammaStoriesGenZStageBlock,

                        WhyJoinSuperChennaiBlock,
                        HowToJoinTimelineBlock,
                        ContactSalesFormBlock,
                        SuperChennaiQuizBlock,
                        MediaHighlightsGalleryBlock,

                        AIArtChallengeBlock,

                        GlobalSearchBlock,
                        PopupBannerBlock,
                        FormPopup,

                        LetsTalkChennaiBlock,
                        BecomeAVolunteerBlock,
                        LiveDetailImageBlock,
                      ],
                    }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                    HorizontalRuleFeature(),
                  ]
                },
              }),
              label: false,
              // required: true,
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({             
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    ...slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
