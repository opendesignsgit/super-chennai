/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from 'next'

import { cn } from 'src/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { AdminBar } from 'src/components/AdminBar'
import { Providers } from 'src/providers'
import { InitTheme } from 'src/providers/Theme/InitTheme'
import { mergeOpenGraph } from 'src/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from 'src/utilities/getURL'
import Footer from 'src/Footer/Component'
import { Header } from '@/Header/Component'

import '@/assets/Css/Accomodation.css'
import '@/assets/Css/Becameavolunteer.css'
import '@/assets/Css/Carousel.css'
import '@/assets/Css/ChennaiChillZone.css'
import '@/assets/Css/ChennaiInvestments.css'
import '@/assets/Css/CostOfLiving.css'
import '@/assets/Css/contact.css'
import '@/assets/Css/CostOfLiving1.css'
import '@/assets/Css/EventsCalendar.css'
import '@/assets/Css/Eventstyle.css'
import '@/assets/Css/Explore.css'
import '@/assets/Css/Footer.css'
import '@/assets/Css/Funchennai.css'
import '@/assets/Css/Header.css'
import '@/assets/Css/HeroSlider.css'
import '@/assets/Css/Innovate.css'
import '@/assets/Css/InnovateSlider.css'
import '@/assets/Css/Volunteer.css'

import '@/assets/Css/Invest.css'
import '@/assets/Css/Live.css'
import '@/assets/Css/SocialChennai.css'

import '@/assets/Css/DivereseDelights.css'
import '@/assets/Css/MenuBar.css'
import '@/assets/Css/PeekCarosel.css'
import '@/assets/Css/Search.css'
import '@/assets/Css/SearchResults.css'
import '@/assets/Css/StartupChennai.css'
import '@/assets/Css/TechEdu.css'
import '@/assets/Css/TrendingChennai.css'
import '@/assets/Css/Utilities.css'
import '@/assets/Css/Utilities1.css'
import '@/assets/Css/VisitPage.css'
import '@/assets/Css/Work.css'
import '@/assets/Css/Welcometosuperchennai.css'
import '@/assets/Css/lexicalCustome.css'
import '@/assets/Css/IconOfTheMonth.css'
import '@/assets/Css/faq.css'
import '@/assets/Css/BlogList.css'

import '@/assets/Css/neighbourhood2_0.css'
import '@/assets/Css/neighbourhood.css'

import '@/assets/Css/Properties/BudgetSlider.css'
import '@/assets/Css/Properties/FiltersSidebar.css'
import '@/assets/Css/Properties/FiltersTopbar.css'
import '@/assets/Css/Properties/Pagination.css'
import '@/assets/Css/Properties/PropertiesPage.css'
import '@/assets/Css/Properties/PropertyCard.css'
import '@/assets/Css/Properties/PropertyDetailPage copy.css'
import '@/assets/Css/Properties/PropertyDetailPage.css'
import '@/assets/Css/Properties/PropertyDetailPage.css'
import '@/assets/Css/Properties/skelton.css'
import '@/assets/Css/Properties/SortBy.css'
import '@/assets/Css/ViewMore.css'
import '@/assets/Css/ritch-text.css'
import '@/assets/Css/singealone.css'
import '@/assets/Css/GenzVideo.css'
import '@/assets/Css/app.css'
import '@/assets/Css/PropertyPage.css'

import { Preloader } from '@/components/Loader/Preloader'
import AIOverviewChat from '@/components/AIOverviewDrawer'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html className={cn(GeistSans.variable, GeistMono.variable)} lang="en" suppressHydrationWarning>
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.ico" rel="icon" type="image/svg+xml" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />
          <Preloader>
            <Header />
            {children}

            <AIOverviewChat />
            <Footer />
          </Preloader>
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@payloadcms',
  },
}
