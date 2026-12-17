import React from 'react'
import Image, { StaticImageData } from 'next/image'

import calendarIcon from '../../assets/images/events/calendar.png'
import timeIcon from '../../assets/images/events/time.png'
import durationIcon from '../../assets/images/events/duration.png'
import genreIcon from '../../assets/images/events/genre.png'
import languageIcon from '../../assets/images/events/language.png'
import locationIcon from '../../assets/images/events/location.png'
import defaultEventImage from '../../assets/images/default/default.jpeg'
import topBannerImage from '../../assets/images/trending-chennai.jpg'

interface TrendingChennaiDetailsProps {
  data: any
}

interface MetaItem {
  id: string
  icon?: StaticImageData
  emoji?: string
  alt: string
  value: string
}

const formatDate = (dateStr?: string): string => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return ''

  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const formatTime = (dateStr?: string): string => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return ''

  return date.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })
}

const TrendingChennaiDetails: React.FC<TrendingChennaiDetailsProps> = ({ data }) => {
  if (!data?.trendingChennai) return null


  const {
    title,
    image,
    description,
    singerName,
    artistDesignation,
    performerRole,
    eventDates,
    details,
    address,
    trendingChennaiCategory,
  } = data.trendingChennai

  const aboutParagraphs =
    data?.content?.root?.children?.filter((child: any) => child.type === 'paragraph') || []

  const firstEventDate = eventDates?.[0]?.date

  const languagesText =
    details?.languages
      ?.map((item: any) => item?.name)
      .filter(Boolean)
      .join(', ') || ''

  const categoryText =
    trendingChennaiCategory
      ?.map((cat: any) => cat?.title)
      .filter(Boolean)
      .join(', ') || ''

  const eventMetaItems: MetaItem[] = [
    {
      id: 'date',
      icon: calendarIcon,
      alt: 'Calendar',
      value: formatDate(firstEventDate),
    },
    {
      id: 'time',
      icon: timeIcon,
      alt: 'Time',
      value: formatTime(details?.eventTime),
    },
    {
      id: 'duration',
      icon: durationIcon,
      alt: 'Duration',
      value: details?.duration || '',
    },
    {
      id: 'age',
      icon: languageIcon,
      alt: 'Age Limit',
      value: details?.ageLimit || '',
    },
    {
      id: 'language',
      icon: languageIcon,
      alt: 'Language',
      value: languagesText,
    },
    {
      id: 'genre',
      icon: genreIcon,
      alt: 'Genre',
      value: details?.genre || '',
    },
    {
      id: 'location',
      icon: locationIcon,
      alt: 'Location',
      value: details?.location?.label || address || '',
    },
    ...(details?.isFree
      ? [{ id: 'free', emoji: '🎟️', alt: 'Free Entry', value: 'Free Entry Available' }]
      : []),
    ...(details?.familyFriendly
      ? [{ id: 'family', emoji: '👨‍👩‍👧‍👦', alt: 'Family Friendly', value: 'Family Friendly Event' }]
      : []),
  ].filter((item) => Boolean(item.value && item.value.trim()))

  return (
    <>
      {/* TOP HERO BANNER */}
      <section className="accaodomationBannerSection">
        <div>
          <Image
            src={topBannerImage}
            alt={title || 'Trending Chennai'}
            priority={false}
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="accodoamationBannerContainer">
          <div className="accodoamationBannerText">
            <h1>Trending Chennai</h1>
            <div className="breadCrum" />
          </div>
        </div>
      </section>

      {/* MAIN EVENT DETAILS */}
      <section className="EventsBanSec SecPadblock12">
        <div className="container max-w-7xl mx-auto">
          <div className="EventContBox flex">
            {/* LEFT COLUMN */}
            <div className="EventLeft">
              <h2>{title}</h2>

              <div className="EventBanImg">
                <Image
                  src={data?.heroImage?.url || defaultEventImage}
                  alt={data?.heroImage?.alt || image?.alt || title || 'Trending Chennai'}
                  width={600}
                  height={400}
                  priority={false}
                  style={{ objectFit: 'cover' }}
                />
              </div>

              {categoryText && (
                <div className="ebanimgbtn flex justify-between items-center mb-[5vh]">
                  <div className="ebbmgiL flex">
                    <h5>{categoryText}</h5>
                  </div>
                </div>
              )}

              {/* ABOUT SECTION */}
              <div className="event-about">
                <h3>About the Event</h3>
                {aboutParagraphs.length > 0 ? (
                  aboutParagraphs.map((para: any, index: number) => (
                    <p key={index}>{para.children?.map((child: any) => child.text).join('')}</p>
                  ))
                ) : (
                  <p>{description}</p>
                )}
              </div>

              {/* PERFORMER / ARTIST SECTION */}
              {(singerName || performerRole) && (
                <div className="EventContBox">
                  <h3>{performerRole || 'Performer'}</h3>
                  <h4 className="flex flex-col mt-4">
                    <strong>{singerName}</strong>
                    {artistDesignation && <small>{artistDesignation}</small>}
                  </h4>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN (METADATA SIDEBAR) */}
            {eventMetaItems.length > 0 && (
              <div className="EventRight">
                <div className="evderibox">
                  <div className="evderListbox">
                    <div className="evderViewbox">
                      {eventMetaItems.map((item) => (
                        <div key={item.id} className="evderlinks flex items-center">
                          <div className="iconsssec flex items-center">
                            {item.icon ? (
                              <Image src={item.icon} alt={item.alt} width={24} height={24} />
                            ) : (
                              <span>{item.emoji}</span>
                            )}
                          </div>
                          <p>{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default TrendingChennaiDetails
