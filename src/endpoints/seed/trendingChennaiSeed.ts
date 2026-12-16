import type { Payload } from 'payload'

interface StaticTrendingItem {
  id: number
  name: string
  slug: string
  para?: string
  TrendingCalendarMonth?: string
  TrendingCalendarTime?: string
  TrendingCalendarCategory?: string
  Homeimage?: string | null
  image?: string | null
  link?: string
  duration?: string
  ageRestriction?: string
  language?: string
  genre?: string
  venue?: string
  trendingDetails: string
  TrendingLink?: string
  YoutubeLink?: string
  meta?: {
    title?: string
    desc?: string
    url?: string
  }
}

export const STATIC_TRENDING_ITEMS: StaticTrendingItem[] = [
  {
    id: 9,
    name: 'Fake Sangeet 2.0',
    slug: 'fake-sangeet-event-3',
    para: '18th July Onwards | 8PM Onwards',
    TrendingCalendarMonth: '18th July 2025',
    TrendingCalendarTime: '08:00 PM',
    TrendingCalendarCategory: 'Sangeet Show',
    Homeimage: '/images/trendingChennai/front/fake-sangeet.jpg',
    image: '/images/trendingChennai/fake-sangeet-inner.jpg',
    link: '/fake-sangeet-2.0',
    duration: '',
    ageRestriction: 'All Ages',
    language: 'English',
    genre: 'Entertainment',
    venue: 'The Slate & Secret Story, Nungambakkam',
    trendingDetails: `We’re back, bigger, bolder & badder than ever 💥
     This isn’t your average night out—it’s a SANGEET SHOWDOWN without the wedding drama!
     Featuring: DJ • Dhol • Photobooth • Glitters • Decor • Live Singer
     Offline tickets launching soon!  Tickets: Live on ClubInn`,
  },
  {
    id: 8,
    name: 'Fake Sangeet 2.0',
    slug: 'fake-sangeet-event-2',
    para: '18th July Onwards | 8PM Onwards',
    TrendingCalendarMonth: '18th July 2025',
    TrendingCalendarTime: '08:00 PM',
    TrendingCalendarCategory: 'Sangeet Show',
    Homeimage: '/images/trendingChennai/front/fake-sangeet.jpg',
    image: '/images/trendingChennai/fake-sangeet-inner.jpg',
    link: '/fake-sangeet-2.0',
    duration: '',
    ageRestriction: 'All Ages',
    language: 'English',
    genre: 'Entertainment',
    venue: 'The Slate & Secret Story, Nungambakkam',
    trendingDetails: `We’re back, bigger, bolder & badder than ever 💥
     This isn’t your average night out—it’s a SANGEET SHOWDOWN without the wedding drama!
     Featuring: DJ • Dhol • Photobooth • Glitters • Decor • Live Singer
     Offline tickets launching soon!  Tickets: Live on ClubInn`,
  },
  {
    id: 7,
    name: 'Fake Sangeet 2.0',
    slug: 'fake-sangeet-event',
    para: '18th July Onwards | 8PM Onwards',
    TrendingCalendarMonth: '18th July 2025',
    TrendingCalendarTime: '08:00 PM',
    TrendingCalendarCategory: 'Sangeet Show',
    Homeimage: '/images/trendingChennai/front/fake-sangeet.jpg',
    image: '/images/trendingChennai/fake-sangeet-inner.jpg',
    link: '/fake-sangeet-2.0',
    duration: '',
    ageRestriction: 'All Ages',
    language: 'English',
    genre: 'Entertainment',
    venue: 'The Slate & Secret Story, Nungambakkam',
    trendingDetails: `We’re back, bigger, bolder & badder than ever 💥
     This isn’t your average night out—it’s a SANGEET SHOWDOWN without the wedding drama!
     Featuring: DJ • Dhol • Photobooth • Glitters • Decor • Live Singer
     Offline tickets launching soon!  Tickets: Live on ClubInn`,
  },
  {
    id: 4,
    name: 'Jiggly Capybara Panna Cotta',
    slug: 'jiggly-capybara-panna-cotta',
    para: 'Everyday',
    TrendingCalendarMonth: 'Available Daily',
    TrendingCalendarTime: '12.00 PM - 10. 30 PM',
    TrendingCalendarCategory: 'Foods',
    Homeimage: '/images/trendingChennai/Home-page-trending-chennai-3.jpg',
    image: '/images/trendingChennai/inner-page-trending-chennai-3.jpg',
    link: '/speed-counselling-study-abroad',
    duration: '',
    ageRestriction: '',
    language: '',
    genre: '',
    venue: 'Only at Lafayette, Nungambakkam,  Chennai',
    trendingDetails: `
   Say hello to the cutest dessert in town – the Jiggly Capybara Panna Cotta! 🐹💛
 Imported straight from Korea’s viral food trends, this eggless, halal-certified dessert is wobbly, jiggly, and adorable.
 Soft, sweet, and silky – this dessert is made for Instagram and made to melt hearts! Whether you're on a dessert date or gifting something adorable, this wobbly treat is just perfect. Please note, it's only available for dine-in – no takeaways. So, reserve your table now on Swiggy or Zomato!
    `,
  },
  {
    id: 3,
    name: 'Cake on a Cone ',
    slug: 'cake-on-a-cone',
    para: 'Everyday',
    TrendingCalendarMonth: 'Available Daily',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Foodie Find / Trending Dessert',
    Homeimage: '/images/trendingChennai/Home-page-trending-chennai-2.jpg',
    image: '/images/trendingChennai/inner-page-trending-chennai-2.jpg',
    link: '/speed-counselling-study-abroad',
    duration: '',
    ageRestriction: '',
    language: '',
    genre: '',
    venue: 'Pastry Mania, Halls Rd, Kilpauk, Chennai',
    trendingDetails: `
    Mini cakes just got cooler! 🎂🍦
 Experience Chennai’s viral Cake on a Cone – where crunchy cones are filled with soft cake, creamy layers, and rich sauces inside. Perfect for surprise gifts, celebrations, or a mid-week sweet craving.
 Only at Pastry Mania, Kilpauk.
 Don’t miss this trending dessert!
    `,
  },
  {
    id: 2,
    name: 'LABUBU DOLL',
    slug: 'labubu-doll',
    para: 'ABOUT LABUBU',
    TrendingCalendarMonth: 'selling for nearly $170,000 at auction.',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Toy',
    Homeimage: '/images/trendingChennai/Labubu-Doll.jpg',
    image: '/images/trendingChennai/Labubu-Doll-Detail.jpg',
    link: '/tamil-nadu-international-kite-festival',
    duration: '',
    ageRestriction: '',
    language: '',
    genre: '',
    venue: '',
    trendingDetails: `
   Labubu, created by Hong Kong-born artist Kasing Lung and produced by Pop Mart, is a one-of-a-kind collectible character that has captured hearts worldwide. Known for its big eyes, jagged teeth, wild tuft of hair, and mischievous charm, Labubu is part of “The Monsters” series — a whimsical collection of fantasy-inspired creatures.
   Celebrity Endorsement: Labubu became a global trend after Blackpink’s Lisa was spotted carrying one in April 2024. Since then, celebrities like Kim Kardashian and Rihanna have joined the fan list, making it a must-have accessory for pop culture lovers.
   Collector’s Craze: Many editions are released in blind boxes, adding mystery and rarity to every purchase. Limited editions can sell out in minutes and resell for many times their retail value, with one life-size Labubu selling for nearly $170,000 at auction.

   Global Popularity: From Asia to the West, Labubu has become a symbol of quirky fashion, artistic expression, and collector prestige. Fans host trading events, share unboxings online, and proudly showcase their finds

    `,
  },
  {
    id: -3,
    name: 'Eventide Coffee – Minimalist Café in Chennai',
    slug: 'eventide-coffee-minimalist-cafe-chennai',
    para: 'Every Day',
    TrendingCalendarMonth: 'Every Day',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Desserts',
    Homeimage: '/images/trendingChennai/003.jpg',
    image: '/images/trendingChennai/366.jpg',
    link: '/fake-sangeet-2.0',
    duration: '',
    ageRestriction: '',
    language: '',
    genre: '',
    venue: 'Injambakkam, Chennai ',
    trendingDetails: `
          Eventide Coffee is Chennai’s newest minimalist café, designed for those who love calm, cozy spaces paired with curated coffee experiences. Whether you’re a coffee aficionado or just looking for a peaceful spot to unwind, this café offers carefully selected brews, from rich espresso shots to smooth filter coffees, all served with attention to detail.

The interior reflects a modern, minimalist aesthetic, creating the perfect backdrop for catching up with friends, working remotely, or simply enjoying a quiet moment with a cup of coffee. Each drink is crafted to highlight the unique flavors of the beans, making it a treat for both the eyes and the palate.

✨ Highlights:

Curated coffee selections and specialty brews
Minimalist, cozy, and Instagrammable interior
Perfect for relaxing, working, or casual meetups
Focus on quality, flavor, and presentation
    `,
    TrendingLink: 'https://maps.app.goo.gl/WJhhy5LzkiW94FNw8 ',
  },
  {
    id: -2,
    name: 'Dark Chocolate Napping Teddy Dessert – Viral Dessert in Chennai!',
    slug: 'dark-chocolate-napping-teddy-dessert-chennai',
    para: 'Every Day',
    TrendingCalendarMonth: 'Every Day',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Desserts',
    Homeimage: '/images/trendingChennai/001.jpg',
    image: '/images/trendingChennai/364.jpg',
    link: '/fake-sangeet-2.0',
    duration: '',
    ageRestriction: '',
    language: '',
    genre: '',
    venue: '',
    trendingDetails: `
  The Dark Chocolate Napping Teddy (also called Sleeping Teddy Dessert) is a viral treat straight from London, now delighting Chennai’s dessert scene! This adorable chocolate teddy is crafted with precision, hiding a silky mango mousse layered with biscoff crumbs inside. Every bite combines rich chocolate, creamy mango, and a crunchy biscuit layer, creating a symphony of textures and flavors.

More than just a dessert, it’s a mini experience — whimsical, fun, and irresistibly cute. Its lifelike teddy shape and delicate craftsmanship make it Instagram-perfect, ideal for sharing on social media or gifting to someone special. Whether you’re a dessert lover, a chocolate enthusiast, or simply in search of something unique, this treat brings together playfulness and indulgence in every bite.

✨ Highlights:

Cute teddy design that’s almost too adorable to eat
Smooth mango mousse balanced with crunchy biscoff crumbs
Rich dark chocolate shell for a decadent finish
Perfect for gifting, special occasions, or personal indulgence
Combines visual appeal with delightful textures and flavors
    `,
    TrendingLink: 'https://www.instagram.com/p/DOscSLtksy4/',
  },
  {
    id: -1,
    name: 'RAINDROP PUDDING – Unique & Minimalist Dessert!',
    slug: 'raindrop-pudding-unique-minimalist-dessert',
    para: 'Every Day',
    TrendingCalendarMonth: 'Every Day',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Desserts',
    Homeimage: '/images/trendingChennai/004.jpg',
    image: '/images/trendingChennai/367.jpg',
    link: '/fake-sangeet-2.0',
    duration: '',
    ageRestriction: '',
    language: '',
    genre: '',
    venue: '@barrocco22.adyar (Adyar branch)',
    trendingDetails: `
  Ever wondered what water in dessert form would taste like? That’s exactly the concept behind the Raindrop Pudding. This minimalist dessert focuses on experience over taste, offering a near flavorless, almost magical texture that’s perfect for adventurous foodies.
  Event / Experience Details:

Ideal for those who love trying unique and innovative desserts.
Makes for a fun, conversation-starting treat on your dessert tour in Chennai.
Exclusively available at @barrocco22.adyar (Adyar branch)
☎️ Call to check availability: +91 98849 52226
✅ 100% Veg & Halal
    `,
    TrendingLink: 'https://www.instagram.com/reel/C3heSbhrhMt/?hl=en ',
  },
  {
    id: 0,
    name: 'JIGGLY CAT PUDDING – Viral Cute Dessert in Chennai!',
    slug: 'jiggly-cat-pudding-viral-cute-dessert-in-chennai',
    para: 'Every Day',
    TrendingCalendarMonth: 'Every Day',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Desserts',
    Homeimage: '/images/trendingChennai/002.jpg',
    image: '/images/trendingChennai/365.jpg',
    link: '/fake-sangeet-2.0',
    duration: '',
    ageRestriction: '',
    language: '',
    genre: '',
    venue: '@barrocco22.adyar (Adyar branch)',
    trendingDetails: `
      Meet Chennai’s cutest pudding! The Jiggly Cat Pudding wiggles and jiggles when you shake it, making it a fun treat for both kids and adults. With a mild coconut flavor, it’s as delicious as it is adorable — almost too cute to eat!
    `,
    TrendingLink: 'https://www.instagram.com/reel/C3heSbhrhMt/?hl=en ',
  },
  {
    id: 1,
    name: 'Chennai  Electric Double-Decker PANORAMA RIDE',
    slug: 'double-decker-bus-chennai-city-bus-ride',
    para: 'Every Day',
    TrendingCalendarMonth: 'Every Day',
    TrendingCalendarTime: '07:00 AM – 10:00 AM | 03:00 PM – 05:00 PM | 08:00 PM – 10:00 PM',
    TrendingCalendarCategory: 'Heritage & City Tour',
    Homeimage: '/images/trendingChennai/doubledeckerbus-image.jpg',
    image: '/images/trendingChennai/doubledeckerbus-image2-source.jpg',
    link: '/chennai-heritage-electric-double-decker-bus-service',
    duration: 'Approx. 2 Hours',
    ageRestriction: 'Open for all ages',
    language: 'English & Tamil',
    genre: 'Heritage, Culture, City Tour',
    venue: 'Chennai City (Multiple Landmarks)',
    trendingDetails: `
<p>
<b>Experience Chennai like never before!</b> 🌆  
The Heritage Electric Double-Decker Bus is an eco-friendly panoramic city tour showcasing Chennai’s rich history and iconic landmarks.
</p>

<p>
This premium AC electric double-decker service was officially inaugurated by <b>Chief Minister M.K. Stalin</b> during the <b>World Tamil Diaspora Day 2026</b>.  
The service is introduced by the <b>Tamil Nadu Tourism Development Corporation (TTDC)</b> and operated by <b>Switch Mobility (Ashok Leyland)</b>.
</p>

<h4>🚌 Major Attractions Covered</h4>
<p>
Marina Beach, Madras High Court, Secretariat, LIC, Spencer Plaza, Napier Bridge,  
Anna & Kalaignar Memorial, MGR & Jayalalithaa Memorial, Santhome Church, Lighthouse,  
Chennai Port, University of Madras, Vivekananda House, Rajaji Hall, Queen Mary’s College, and many more.
</p>

<h4>✅ Inclusions</h4>
<ul>
  <li>Professional tour guide from boarding to drop-off</li>
  <li>Refreshment & relaxation stop at Hotel Tamil Nadu</li>
  <li>Friendly assistance from drivers, tour helpers, and staff</li>
</ul>

<h4>⚠️ Important Notes</h4>
<ul>
  <li>Alcohol consumption is strictly prohibited</li>
  <li>Travel insurance & medical expenses are not included</li>
  <li>Coach follows only tour manager-approved routes</li>
</ul>

<h4>🎟 Ticket Prices</h4>
<ul>
  <li>Adults: ₹200</li>
  <li>Children (4–10 years): ₹150</li>
</ul>

<p>
✨ Perfect for tourists, families, history lovers, and locals who want to rediscover Chennai from a fresh perspective with comfort, sustainability, and stunning city views.
</p>
`,
    TrendingLink:
      'https://ttdconline.com/tour/details/CHENNAI%20DOUBLE%20DECKER%20PANORAMA%20RIDE/Package',
    YoutubeLink: 'https://www.youtube.com/watch?v=Lmae30kTD8s',
    meta: {
      title: 'Trending Chennai City Ride on Double Decker Bus, Super Chennai',
      desc: 'Enjoy a panoramic Chennai city ride on an electric double-decker bus, showcasing heritage landmarks, cultural icons and scenic coastline.',
      url: '/chennai-heritage-electric-double-decker-bus-service',
    },
  },
  {
    id: 28754,
    name: 'Glow Garden Mahabalipuram',
    slug: 'glow-garden-mahabalipuram-chennai',
    para: 'New in Chennai',
    TrendingCalendarMonth: 'Every Day',
    TrendingCalendarTime: '01:00 PM – 05:30 PM | 06:00 PM – 11:00 PM',
    TrendingCalendarCategory: 'Family Attraction & Night Tourism',
    Homeimage: '/images/trendingChennai/banner-big-1-source (1).jpg.jpeg',
    image: '/images/trendingChennai/banner-big-1-source.jpg.jpeg',
    link: '/glow-garden-mahabalipuram',
    duration: '2–3 Hours',
    ageRestriction: 'Open for all ages',
    language: 'Tamil & English',
    genre: 'Family, Kids, Light Park, Tourism',
    venue: 'Mamallapuram (Mahabalipuram), Tamil Nadu',
    trendingDetails: `
  <p>
  <b>New in Chennai‼️ 🌟</b><br/>
  Glow Garden Mahabalipuram is a spectacular night-time attraction, newly revamped from <b>Maragatha Punga</b> and inaugurated by the <b>Hon’ble Chief Minister of Tamil Nadu</b>.
  </p>

  <p>
   This magical glow park features mesmerizing LED installations of animals, birds, insects, and flowers, creating an international-level experience similar to attractions seen in Singapore ✨
</p>

<h4>🌈 Highlights</h4>
<p>
3D glowing animal figures, LED flower installations, themed zones like <b>Rose Garden</b> and <b>Animal Kingdom</b>, toy train rides, food courts, and multiple interactive zones.
</p>

<h4>🎟 Ticket Details</h4>
<ul>
  <li>Children below 3.3 ft: Free entry</li>
  <li>Day Time (1:00 PM – 5:30 PM): ₹100 – Indoor Glow Garden</li>
  <li>Evening (6:00 PM – 11:00 PM): ₹200 – Indoor & Outdoor Glow Garden + rides</li>
</ul>

<h4>🎢 Rides Included (Evening)</h4>
<ul>
  <li>Toy Train</li>
  <li>Joker Swing</li>
  <li>Bee Carousel</li>
  <li>Carousel</li>
  <li>Crazy Roller</li>
</ul>

<h4>➕ Additional Paid Activities</h4>
<ul>
  <li>Human Gyro</li>
  <li>360° Cycle</li>
  <li>Bungee Trampoline</li>
  <li>Boating</li>
</ul>

<h4>📌 Key Information</h4>
<ul>
  <li>Location: Mamallapuram (Mahabalipuram), Tamil Nadu</li>
  <li>Inauguration Date: February 6, 2026</li>
  <li>Purpose: Developed as a night-time tourist attraction after monuments close</li>
</ul>

<p>
✨ <b>Highly recommended for evening visits</b> — the glowing lights and ambience look absolutely stunning after sunset.<br/>
An ideal spot for a fun, memorable family outing.
</p>
`,
    TrendingLink: 'https://www.instagram.com/reel/DUfA6bMEvLA/?igsh=MzJqb2g5NTNyMGI1',
    YoutubeLink: '',
    meta: {
      title: 'Trending Chennai Spotlight: Glow Garden Opens in Mahabalipuram',
      desc: 'Discover Glow Garden Mahabalipuram with colourful glow displays, themed gardens, kids’ activities and enchanting night views perfect for a fun outing..',
      url: 'https://www.superchennai.com/trending-chennai/glow-garden-mahabalipuram',
    },
  },
  {
    id: 102332,
    name: 'Perambur Park Chennai | New Play Areas & Sports Zones',
    slug: 'perambur-park-chennai',
    para: 'Upgraded Park in North Chennai',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Now Open',
    TrendingCalendarCategory: 'Parks | Recreation | Family Spots',
    Homeimage: '/images/trendingChennai/perambur-park-trending.jpeg',
    image: '/images/trendingChennai/perambur-park-trending.jpeg',
    link: '/trending-chennai/perambur-park-chennai',
    duration: 'Open Daily',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Parks | Family Activities | Outdoor Recreation',
    venue: 'Perambur, Chennai',
    trendingDetails: `
<p>
A popular park in North Chennai has undergone a major transformation! 😍
</p>

<p>
The recently upgraded <b>Murasoli Maran Park</b> is now open, offering a vibrant space for visitors of all age groups.
</p>

<p>
From a dedicated skating rink and badminton courts to the newly installed Centenary Coin Pillar, the park features a variety of attractions for recreation and relaxation.
</p>

<p>
One of the standout additions is the <b>Inclusive Play Area</b>, thoughtfully designed to ensure children of all abilities can enjoy and play together. ♿❤️
</p>

<p>
📍 <b>Location:</b> 340, Paper Mills Road, Perambur (under the flyover)<br/>
⏰ <b>Timings:</b> 7:00 AM – 9:00 PM (Daily)
</p>

<p>
Plan your visit this weekend and experience the upgraded space.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Perambur Park Chennai | New Play Areas & Sports Zones',
      desc: 'Perambur park now features modern play zones, sports courts, and inclusive spaces, making it a great Chennai destination for families, kids, and weekend outings.',
      url: 'https://www.superchennai.com/trending-chennai/perambur-park-chennai',
    },
  },
  {
    id: 102330,
    name: 'Velachery–St. Thomas Mount MRTS Extension Now Open',
    slug: 'velachery-to-st-thomas-mount-train-chennai-mrts-update',
    para: 'New MRTS Connectivity in Chennai',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Route Opened',
    TrendingCalendarCategory: 'Transport | Infrastructure | City Connectivity',
    Homeimage: '/images/trendingChennai/valacheri-train-trending.png',
    image: '/images/trendingChennai/valacheri-train-trending.png',
    link: '/trending-chennai/velachery-to-st-thomas-mount-train-chennai-mrts-update',
    duration: 'Daily Train Services',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Public Transport | City Infrastructure | Rail Connectivity',
    venue: 'Chennai',
    trendingDetails: `
<p>
The newly operational stretch improves Chennai’s transport network by connecting the <b>Velachery MRTS terminal</b> with <b>St. Thomas Mount</b>, an important transit point. This connection allows passengers to easily switch between MRTS services, Chennai Metro, and suburban trains, making daily commuting smoother and more efficient.
</p>

<p>
Before opening the route to the public, the line underwent safety inspections and high-speed trial runs conducted by the <b>Chief Commissioner of Railway Safety (CRS)</b> team from Delhi to confirm that the corridor met all safety and operational requirements.
</p>

<h4>🚆 Key Highlights</h4>
<ul>
  <li>Route: <b>Velachery – St. Thomas Mount MRTS corridor</b></li>
  <li>Distance: <b>Around 5 km extension</b></li>
  <li>Interchange Point: <b>Direct access to Chennai Metro and suburban rail services at St. Thomas Mount</b></li>
  <li>Advantage: <b>Quicker travel and improved public transport connectivity for commuters in South Chennai</b></li>
</ul>

<p>
The new extension strengthens Chennai’s urban mobility by integrating multiple rail networks and making public transport more convenient for residents across the southern parts of the city.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai MRTS Update | Velachery to St Thomas Mount Train Opens',
      desc: 'Velachery to St Thomas Mount train services begin on the Chennai MRTS extension, improving South Chennai travel with metro links, now in Trending Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/velachery-to-st-thomas-mount-train-chennai-mrts-update',
    },
  },
  {
    id: 102329,
    name: 'Marina Beach Blue Flag Phase 2 Upgrade Opens in Chennai',
    slug: 'marina-beach-blue-flag-phase-2',
    para: 'Marina Beach Infrastructure Upgrade',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Phase 2 Opened',
    TrendingCalendarCategory: 'Tourism | Public Infrastructure | Sustainability',
    Homeimage: '/images/trendingChennai/Marina Blue Flag.jpeg',
    image: '/images/trendingChennai/Marina Blue Flag.jpeg',
    link: '/trending-chennai/marina-beach-blue-flag-phase-2',
    duration: 'Open for Visitors',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Tourism | Beach Development | City Infrastructure',
    venue: 'Chennai',
    trendingDetails: `
<p>
The second phase of the <b>Blue Flag enhancement project</b> at <b>Marina Beach</b> in Chennai was opened to visitors around <b>February 22, 2026</b>. Located opposite <b>Vivekananda House</b>, the upgraded section introduces improved visitor facilities designed to meet international standards of cleanliness, safety, and sustainability.
</p>

<p>
The project, developed with an investment of around <b>₹7 crore</b>, focuses on creating a safer and more comfortable beach environment for tourists and local visitors while maintaining eco-friendly infrastructure.
</p>

<h4>🏖️ Key Highlights</h4>
<ul>
  <li>Bamboo umbrellas and eco-friendly seating arrangements</li>
  <li>Dedicated children’s play zones</li>
  <li>Watchtowers and improved safety monitoring</li>
  <li>Designated safe zones for tourists</li>
</ul>

<h4>📍 Project Timeline</h4>
<ul>
  <li>Phase 2 opened to visitors in <b>February 2026</b></li>
  <li>The first phase was inaugurated by <b>Deputy Chief Minister Udhayanidhi Stalin</b> on <b>August 3, 2025</b></li>
</ul>

<p>
The Blue Flag initiative is part of Chennai’s broader effort to transform <b>Marina Beach</b> into a <b>cleaner, safer, and internationally recognized beach destination</b> with sustainable infrastructure improvements for visitors.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Marina Beach Blue Flag: Phase 2 Opens with New Facilities',
      desc: ' Marina Beach Blue Flag Phase 2 opens opposite Vivekananda House with bamboo seating, play zones and watchtowers, now highlighted in Trending Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/marina-beach-blue-flag-phase-2',
    },
  },
  {
    id: 102330,
    name: 'Chennai Ula 2.0 Hop-On Hop-Off A/C Tourist Bus Service Launched',
    slug: 'chennai-ula-2-hop-on-hop-off-bus',
    para: 'New Tourist Bus Experience in Chennai',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Service Launched',
    TrendingCalendarCategory: 'Tourism | Transport | City Experience',
    Homeimage: '/images/trendingChennai/ulaa-bus.jpeg',
    image: '/images/trendingChennai/ulaa-bus.jpeg',
    link: '/trending-chennai/chennai-ula-2-hop-on-hop-off-bus',
    duration: 'Daily 6 AM – 10 PM',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Tourism | City Sightseeing | Public Transport',
    venue: 'Chennai',
    trendingDetails: `
<p>
Chennai introduced its upgraded <b>hop-on hop-off tourist bus service, Chennai Ula 2.0</b>, on <b>February 27, 2026</b>. The service is designed to help tourists and residents explore the city’s iconic attractions through a convenient and affordable sightseeing experience.
</p>

<p>
The air-conditioned buses travel along a <b>46-km route</b> connecting several popular landmarks across Chennai. With a single ticket, passengers can enjoy <b>unlimited rides throughout the day</b>, making it easier to hop on and off at different destinations.
</p>

<h4>🚌 Service Highlights</h4>
<ul>
  <li>Launch date: <b>February 27, 2026</b></li>
  <li>Route length: <b>46 km</b> covering major tourist attractions</li>
  <li>Buses operate every <b>30 minutes</b></li>
  <li>Flat ticket price of <b>₹100</b> for unlimited rides in a day</li>
</ul>

<h4>📍 Key Stops</h4>
<ul>
  <li>Marina Beach</li>
  <li>Guindy</li>
  <li>Besant Nagar</li>
  <li>Santhome</li>
  <li>MGR Central Railway Station</li>
  <li>High Court</li>
  <li>Birla Planetarium</li>
</ul>

<h4>🎫 Booking</h4>
<ul>
  <li>Tickets available directly from the <b>bus conductor</b></li>
  <li>Online booking through the <b>Chennai One App</b></li>
</ul>

<p>
Chennai Ula 2.0 aims to provide a <b>comfortable, flexible, and budget-friendly sightseeing option</b>, helping visitors discover the city’s cultural landmarks, beaches, and historic attractions with ease.
</p>
`,
    TrendingLink: 'https://www.chennaione.in/',
    YoutubeLink: '',
    meta: {
      title: ' Chennai Tourist Bus: Chennai Ula 2.0 A/C Hop-On Hop-Off City Tour',
      desc: 'Chennai tourist bus Chennai Ula 2.0 is part of Trending Chennai, offering AC hop-on hop-off rides across Marina, Guindy and Besant Nagar with 23 stops.',
      url: 'https://www.superchennai.com/trending-chennai/chennai-ula-2-hop-on-hop-off-bus',
    },
  },
  {
    id: 102331,
    name: 'Marina Beach Gets New Statue Celebrating Education',
    slug: 'chennai-marina-beach-statue-education-monument',
    para: 'New Landmark at Marina Beach',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: 'Monument Unveiled',
    TrendingCalendarCategory: 'City Landmark | Culture | Public Space',
    Homeimage: '/images/trendingChennai/merina-beac-celebrate.jpeg',
    image: '/images/trendingChennai/merina-beac-celebrate.jpeg',
    link: '/trending-chennai/chennai-marina-beach-statue-education-monument',
    duration: 'Open All Day',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'City Landmark | Culture | Tourism',
    venue: 'Marina Beach, Chennai',
    trendingDetails: `
<p>
<b>Marina Beach</b> has a striking new addition. The newly unveiled <b>Statue of Education</b> now stands proudly along Chennai’s iconic shoreline.
</p>

<p>
Unveiled by <b>M. K. Stalin</b>, the monument symbolises the power of knowledge and the transformative role education plays in shaping society.
</p>

<p>
The statue celebrates how education can uplift people from all walks of life—encouraging students, professionals, and dreamers alike to move forward, pursue their ambitions, and reach new heights.
</p>

<p>
Placed along one of the city’s most visited landmarks, the monument is expected to inspire visitors while adding another meaningful cultural symbol to Chennai’s historic Marina Beach promenade.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai Marina Beach Statue | New Symbol of Education',
      desc: 'A new Chennai Marina Beach statue unveiled by M. K. Stalin celebrates education and inspires students and visitors along the shoreline, now in Trending Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/chennai-marina-beach-statue-education-monument',
    },
  },
  {
    id: 3333,
    name: 'Tata JLR Manufacturing Facility Inauguration',
    slug: 'tata-jlr-manufacturing-facility-panapakkam-tamil-nadu',
    para: 'Industrial Milestone',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Inaugurated',
    TrendingCalendarCategory: 'Industry & Development',
    Homeimage: '/images/trendingChennai/tata-jlr-panapakkam-main.jpeg',
    image: '/images/trendingChennai/tata-jlr-panapakkam-banner.jpeg',
    link: '/tata-jlr-manufacturing-facility-panapakkam',
    duration: 'Long-term Industrial Project',
    ageRestriction: 'Not Applicable',
    language: 'English & Tamil',
    genre: 'Industry, Manufacturing, Employment',
    venue: 'Panapakkam, Tamil Nadu',
    trendingDetails: `
<p>
<b>A major milestone in Tamil Nadu’s industrial growth!</b> 🏭  
Tamil Nadu Chief Minister <b>M. K. Stalin</b> formally inaugurated the new <b>Tata Jaguar Land Rover (JLR) manufacturing facility</b> at <b>Panapakkam</b>.
</p>

<p>
This greenfield automotive plant is being developed through a phased investment of <b>₹9,000 crore</b>, showcasing a strong commitment to advanced manufacturing and sustainable mobility.
</p>

<p>
The facility is designed to manufacture both <b>internal combustion engine (ICE)</b> vehicles and <b>electric vehicles (EVs)</b>, aligning with the future direction of the global automobile industry.
</p>

<h4>🏭 Key Highlights</h4>
<ul>
  <li>Annual production capacity of up to <b>250,000 vehicles</b></li>
  <li>Manufacturing of ICE and EV models</li>
  <li>Strengthens Tamil Nadu’s position as a leading automotive hub</li>
</ul>

<h4>👷 Employment & Economic Impact</h4>
<ul>
  <li>More than <b>5,000 direct and indirect job opportunities</b></li>
  <li>Boosts local workforce and skill development</li>
  <li>Enhances the regional supplier and ancillary ecosystem</li>
</ul>

<p>
✨ The new Tata JLR plant highlights Tamil Nadu’s continued focus on <b>industrial expansion, innovation, sustainability, and job creation</b>, driving long-term economic growth in and around Panapakkam.
</p>
`,
    TrendingLink: 'https://www.instagram.com/reel/DUiVIfekvCI/?igsh=NXhsOXMzdW44M2c0',
    YoutubeLink: '',
    meta: {
      title: 'Tata JLR Opens New Manufacturing Plant in Panapakkam',
      desc: 'A ₹9,000 crore Tata JLR plant opens in Panapakkam, inaugurated by M.K. Stalin, bringing advanced auto production, EV capability and thousands of new local jobs.',
      url: 'https://www.superchennai.com/trending-chennai/tata-jlr-manufacturing-plant-panapakkam ',
    },
  },
  {
    id: 7223,
    name: 'CREDAI Chennai Fairpro 2026',
    slug: 'credai-chennai-fairpro-2026-real-estate-expo',
    para: 'Trending Chennai Expo',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: '10:00 AM – 9:00 PM',
    TrendingCalendarCategory: 'Real Estate & Property Expo',
    Homeimage: '/images/trendingChennai/credai-trending.jpeg',
    image: '/images/trendingChennai/credai-trending.jpeg',
    link: '/trending-chennai/credai-chennai-fairpro-2026-real-estate-expo',
    duration: '3 Days',
    ageRestriction: 'Open for all',
    language: 'English & Tamil',
    genre: 'Real Estate, Property, Investment Expo',
    venue: 'Chennai Trade Centre, Nandambakkam',
    trendingDetails: `
<p>
<b>Your future home could be waiting for you at CREDAI Chennai Fairpro 2026.</b> 🏡  
Be part of Chennai’s most anticipated real estate expo, bringing together trusted <b>CREDAI developers</b>, premium residential projects, and exclusive offers under one roof.
</p>

<p>
This Chennai expo is the perfect destination to explore <b>apartments, villas, plots</b>, and smart <b>investment opportunities</b>, helping homebuyers and investors compare options and make confident decisions.
</p>

<p>
Taking place from <b>20th to 22nd February 2026</b> at the <b>Chennai Trade Centre, Nandambakkam</b>, this upcoming Chennai expo stands out as a major event for property seekers.
</p>

<h4>🏢 Expo Highlights</h4>
<ul>
  <li>80+ leading CREDAI developers</li>
  <li>500+ residential & investment property options</li>
  <li>Instant bookings and expert consultations</li>
  <li>Flexible payment plans and bank tie-ups</li>
  <li>Special expo-only deals and offers</li>
</ul>

<p>
✨ Walk in, explore endless possibilities, and secure your dream home with confidence.<br/>
Register now for your <b>FREE VIP Pass</b> and take the next step toward making your dream a reality.
</p>

<h4>📅 Event Details</h4>
<ul>
  <li>Dates: 20, 21 & 22 February 2026</li>
  <li>Time: 10:00 AM – 9:00 PM</li>
  <li>Venue: Chennai Trade Centre, Nandambakkam</li>
</ul>
`,
    TrendingLink: 'https://credai.eventink.in/register.html ',
    YoutubeLink: '',
    meta: {
      title: 'Chennai Expo Alert: CREDAI Fairpro 2026 at Chennai Trade Centre',
      desc: 'Don’t miss Chennai’s top real estate expo at the Chennai Trade Centre. CREDAI Fairpro 2026 brings premium homes, offers, and on-spot bookings..',
      url: 'https://www.superchennai.com/trending-chennai/credai-chennai-fairpro-2026-real-estate-expo',
    },
  },
  {
    id: 6322,
    name: 'Chennai Metro Phase II',
    slug: 'chennai-metro-phase-2-update-2026-poonamallee-vadapalani',
    para: 'Trending Chennai Update',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Expected Soon',
    TrendingCalendarCategory: 'Infrastructure & Transport',
    Homeimage: '/images/trendingChennai/metro-trending smsall.jpeg',
    image: '/images/trendingChennai/source-metro-trending-banner.jpeg',
    link: '/trending-chennai/chennai-metro-phase-2-update-2026-poonamallee-vadapalani',
    duration: 'Operational Update',
    ageRestriction: 'Not Applicable',
    language: 'English & Tamil',
    genre: 'Metro Rail, Infrastructure, Urban Development',
    venue: 'Poonamallee – Vadapalani Corridor, Chennai',
    trendingDetails: `
<p>
<b>Major progress on Chennai Metro Rail Phase II!</b> 🚇  
As of early February 2026, Chennai Metro Rail Limited (CMRL) is preparing to open the <b>Poonamallee–Vadapalani corridor</b> following approvals from the <b>Railway Board</b>.
</p>

<p>
Trial runs on this stretch have been successfully completed, and <b>Vadapalani</b> is set to play a crucial role as a key interchange station connecting <b>Phase I and Phase II</b>.
</p>

<h4>📌 Key Updates for 2026</h4>
<ul>
  <li>Trial operations between <b>Porur and Vadapalani</b> completed</li>
  <li>Features a <b>5.5 km-long double-decker viaduct</b>, a major engineering highlight</li>
  <li>Railway Board clearance granted in late January 2026</li>
  <li>Final approval from <b>Commissioner of Metro Rail Safety (CMRS)</b> awaited</li>
</ul>

<h4>🏗 Construction & Expansion Progress</h4>
<ul>
  <li>TBM <b>Pelican</b> completed a twin tunnel drive</li>
  <li>TBM <b>Bhavani</b> achieved breakthrough at RK Salai</li>
  <li>Proposed seven-storey commercial complex with four-level mechanical parking near <b>Arumbakkam Metro</b></li>
</ul>

<h4>👥 Passenger Growth & Offers</h4>
<ul>
  <li>Over <b>93 lakh commuters</b> recorded in January 2026</li>
  <li>Daily ridership crossed <b>3.8 lakh passengers</b></li>
  <li><b>20% discount</b> available on QR-based tickets and NCMC cards</li>
</ul>

<p>
⚠️ <b>Note:</b> Certain station-related works along the Poonamallee–Vadapalani stretch are still in progress and are expected to be completed by <b>mid-2026</b>.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai Metro Rail Phase II Update 2026: Poonamallee–Vadapalani',
      desc: 'Latest Chennai Metro Rail Phase II update: Poonamallee–Vadapalani trial runs completed; CMRS approval awaited. Opening expected soon.',
      url: 'https://www.superchennai.com/trending-chennai/chennai-metro-phase-2-update-2026-poonamallee-vadapalani',
    },
  },
  {
    id: 2325,
    name: 'Madhya Kailash L-Shaped Flyover',
    slug: 'madhya-kailash-l-shaped-flyover-chennai',
    para: 'New in Chennai',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: '—',
    TrendingCalendarCategory: 'Infrastructure & Urban Development',
    Homeimage: '/images/trendingChennai/L SHAPE-banner.jpeg',
    image: '/images/trendingChennai/L SHAPE-banner.jpeg',
    link: '/madhya-kailash-l-shaped-flyover',
    duration: '—',
    ageRestriction: 'Not applicable',
    language: 'Tamil & English',
    genre: 'Infrastructure, Architecture, Transport',
    venue: 'Madhya Kailash Junction, Adyar, Chennai',
    trendingDetails: `
<p>
<b>Where culture meets modern infrastructure! ✨</b><br/>
The Madhya Kailash ‘L’-shaped flyover is more than a traffic solution — its architectural concept is inspired by <b>Muthamizh</b> (Iyal, Isai, and Natakam), symbolizing structure, rhythm, and movement.
</p>

<p>
This iconic project blends Tamil heritage with contemporary urban design, making it one of Chennai’s most unique flyovers.
</p>

<h4>📍 Project Overview</h4>
<ul>
  <li>Inaugurated by: Hon’ble Chief Minister M. K. Stalin</li>
  <li>Date: February 15, 2026</li>
  <li>Location: Adyar – connecting Sardar Patel Road and OMR</li>
  <li>Length: 652 meters</li>
  <li>Type: Uni-directional L-shaped flyover</li>
  <li>Project Cost: ₹60.68 crore</li>
</ul>

<h4>🚦 Purpose & Traffic Benefit</h4>
<p>
The flyover creates a signal-free corridor for vehicles travelling from Guindy / Adyar towards OMR, significantly reducing congestion at the busy junction.
</p>

<ul>
  <li>Handles nearly 11,000 vehicles per hour</li>
  <li>Minimizes waiting time</li>
  <li>Ensures faster and smoother traffic flow</li>
</ul>

<p>
🏙 <b>A landmark that combines culture, functionality, and smart mobility for modern Chennai.</b>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Trending Chennai: Madhya Kailash Flyover Traffic Relief',
      desc: 'The Madhya Kailash Flyover is Trending Chennai news, easing traffic at Adyar junction and improving connectivity from Guindy to OMR.',
      url: 'https://www.superchennai.com/trending-chennai/madhya-kailash-flyover',
    },
  },
  {
    id: 62322,
    name: 'Korukkupet Rail Overbridge',
    slug: 'korukkupet-rail-overbridge-chennai',
    para: 'Trending Chennai',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: '—',
    TrendingCalendarCategory: 'Infrastructure & Urban Development',
    Homeimage: '/images/trendingChennai/madhya-kailash-flyover-iiner.jpeg',
    image: '/images/trendingChennai/madhya-kailash-flyover-iiner.jpeg',
    link: '/korukkupet-rail-overbridge',
    duration: '—',
    ageRestriction: 'Not applicable',
    language: 'Tamil & English',
    genre: 'Infrastructure, Transport, Urban Development',
    venue: 'Korukkupet–Manali Road (Level Crossing 2B), North Chennai',
    trendingDetails: `
<p>
<b>North Chennai gets a major traffic upgrade! 🚧✨</b><br/>
The Korukkupet Rail Overbridge at Korukkupet–Manali Road (Level Crossing 2B) was inaugurated on <b>February 12, 2026</b> by Hon’ble Chief Minister M. K. Stalin.
</p>

<p>
Built to replace the busy railway level crossing, the new flyover ensures seamless vehicle movement and improved road safety for thousands of daily commuters.
</p>

<h4>📍 Project Highlights</h4>
<ul>
  <li>Location: Korukkupet–Manali Road, North Chennai</li>
  <li>Length: 840 metres</li>
  <li>Railway Span: 72 metres</li>
  <li>Carriageway Width: 8.40 metres</li>
  <li>Project Cost: ₹96.04 crore</li>
</ul>

<h4>🚦 Traffic & Connectivity Benefits</h4>
<p>
The overbridge eliminates long waiting times at Level Crossing 2B, significantly reducing congestion and enhancing safety.
</p>

<ul>
  <li>Faster travel between Korukkupet, Tondiarpet, and Kodungaiyur</li>
  <li>Reduced vehicle idling and traffic buildup</li>
  <li>Smoother daily commute for residents and transport vehicles</li>
</ul>

<p>
🏙 <b>A crucial infrastructure milestone strengthening North Chennai’s transport network and supporting uninterrupted urban mobility.</b>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Trending Chennai : Korukkupet Bridge Opens Infrastructure Update',
      desc: 'The new Korukkupet bridge in North Chennai replaces Level Crossing 2B to ease traffic congestion. A ₹96 crore infrastructure project now trending in Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/korukkupet-bridge',
    },
  },
  {
    id: 62323,
    name: 'Broadway Bus Stand Chennai Redevelopment',
    slug: 'broadway-bus-stand-redevelopment',
    para: 'Trending Chennai',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: '—',
    TrendingCalendarCategory: 'Infrastructure & Urban Development',
    Homeimage: '/images/trendingChennai/brodway-main.jpeg',
    image: '/images/trendingChennai/brodway-banner.jpeg',
    link: '/broadway-bus-stand-redevelopment',
    duration: '30 Months (Estimated Completion)',
    ageRestriction: 'Not applicable',
    language: 'Tamil & English',
    genre: 'Infrastructure, Transport, Urban Development',
    venue: 'Broadway Bus Stand (Parry’s Corner), Chennai',
    trendingDetails: `
<p>
<b>Chennai’s iconic Broadway Bus Stand begins a massive transformation! 🏗️✨</b><br/>
The historic terminus is undergoing a ₹822.70 crore redevelopment to become a modern multi-modal transport hub integrating transit, retail, office spaces, and structured parking.
</p>

<p>
To facilitate construction, bus operations were temporarily shifted from <b>January 24, 2026</b>. North-bound buses now operate from Ibrahim Salai (Royapuram), while south-bound services function from Island Grounds.
</p>

<h4>🏗️ Project Overview</h4>
<ul>
  <li>Total Project Cost: ₹822.70 crore</li>
  <li>9-level multi-storey parking structure</li>
  <li>8-storey modern bus terminal</li>
  <li>Commercial, retail & office spaces integrated within the complex</li>
</ul>

<h4>🚌 Capacity & Infrastructure</h4>
<ul>
  <li>97 bus bays across two floors</li>
  <li>Parking for 3,700+ vehicles</li>
  <li>30 lifts & 27 escalators</li>
  <li>Electric vehicle charging stations</li>
  <li>Seamless metro connectivity</li>
</ul>

<h4>⏳ Timeline & Objective</h4>
<p>
Scheduled for completion in approximately 30 months, the project will replace the 1960s-era terminus with a commuter-friendly, world-class facility.
</p>

<ul>
  <li>Reduces congestion in Parry’s Corner</li>
  <li>Enhances urban mobility</li>
  <li>Creates a seamless multi-modal transport experience</li>
</ul>

<p>
🏙 <b>A landmark infrastructure upgrade set to redefine public transport in central Chennai.</b>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Broadway Bus Stand Chennai Redevelopment – Trending Chennai Update',
      desc: 'Broadway Bus Stand Chennai undergoes ₹822 crore redevelopment into a modern multi-modal hub with parking, retail, and metro connectivity. Now trending Chennai',
      url: 'https://www.superchennai.com/trending-chennai/broadway-bus-stand-redevelopment',
    },
  },
  {
    id: 62324,
    name: 'MKB Nagar Bus Depot Upgrade',
    slug: 'mkb-nagar-bus-depot-upgrade-chennai',
    para: 'Trending Chennai',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: '—',
    TrendingCalendarCategory: 'Infrastructure & Urban Development',
    Homeimage: '/images/trendingChennai/bustop-k-main.jpeg',
    image: '/images/trendingChennai/bustop-k.jpeg',
    link: '/mkb-nagar-bus-depot',
    duration: 'Operational from Early 2026',
    ageRestriction: 'Not applicable',
    language: 'Tamil & English',
    genre: 'Infrastructure, Transport, Public Mobility',
    venue: 'MKB Nagar Bus Terminal, North Chennai',
    trendingDetails: `
<p>
<b>MKB Nagar Bus Terminal gets a stunning modern makeover! 🌿✨</b><br/>
The newly upgraded terminal, opened in early 2026, features a striking tree-inspired steel roof design under the North Chennai Development initiative, giving the depot a contemporary and sustainable look.
</p>

<h4>🌿 Sustainable & Modern Design</h4>
<ul>
  <li>Signature tree-style steel roofing structure</li>
  <li>Improved ventilation and passenger comfort</li>
  <li>Upgraded waiting and circulation areas</li>
</ul>

<h4>⚡ Electric Bus Infrastructure</h4>
<p>
The terminal serves as a major hub for MTC’s rollout of 625 low-floor electric buses, supporting Chennai’s shift towards eco-friendly public transportation.
</p>

<ul>
  <li>Dedicated facilities for electric bus operations</li>
  <li>Supports green mobility initiatives</li>
  <li>Enhanced connectivity across North Chennai</li>
</ul>

<h4>♿ Passenger-Friendly Facilities</h4>
<ul>
  <li>Improved accessibility for senior citizens</li>
  <li>Facilities designed for the differently-abled</li>
  <li>Smoother entry, exit, and boarding experience</li>
</ul>

<p>
🏙 <b>A key milestone in North Chennai’s transport infrastructure upgrade, strengthening sustainable and efficient urban mobility.</b>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Trending Chennai : MKB Nagar Bus Depot Modern Upgrade 2026',
      desc: 'MKB Nagar bus depot gets a modern upgrade with tree-style roofing and electric bus facilities under North Chennai development. Now trending Chennai transport news.',
      url: 'https://www.superchennai.com/trending-chennai/mkb-nagar-bus-depot',
    },
  },
  {
    id: 62325,
    name: 'Retteri Lake Park',
    slug: 'retteri-lake-park-chennai',
    para: 'Trending Chennai',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Morning & Evening',
    TrendingCalendarCategory: 'Parks & Recreation',
    Homeimage: '/images/trendingChennai/kolathur.jpeg',
    image: '/images/trendingChennai/kolathur.jpeg',
    link: '/retteri-lake-park',
    duration: 'Open daily from early morning to 10:00 AM and from 4:00 PM onwards',
    ageRestriction: 'Open to all age groups',
    language: 'Tamil & English',
    genre: 'Public Park, Recreation, Family Attraction',
    venue: 'Retteri Lake, Kolathur, Chennai',
    trendingDetails: `
  <p>
<b>Kolathur welcomes a refreshing new waterfront retreat! 🌿✨</b><br/>
The newly developed Retteri Lake Park, opened to the public in February 2026, offers a scenic lakeside escape with landscaped surroundings and thoughtfully designed recreational spaces for families and fitness enthusiasts.
</p>

<h4>🌊 Beautiful Waterfront Setting</h4>
<ul>
  <li>Lake-facing walking tracks with spacious pathways</li>
  <li>Comfortable seating areas with relaxing views</li>
  <li>Creative wall art enhancing the park’s ambiance</li>
</ul>

<h4>🎨 Science-Themed Kids Play Zone</h4>
<ul>
  <li>Innovative and interactive play structures</li>
  <li>Safe and vibrant recreational space for children</li>
  <li>Encourages fun learning through themed installations</li>
</ul>

<h4>🌅 Perfect Leisure Spot</h4>
<ul>
  <li>Ideal for morning walks and evening relaxation</li>
  <li>Landscaped greenery offering a refreshing environment</li>
  <li>Quickly becoming a favorite family destination in North Chennai</li>
</ul>

<p>
🏙 <b>A vibrant addition to Chennai’s urban recreation spaces, blending nature, fitness, and family-friendly fun.</b>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Trending Chennai : Retteri Lake Park Opens Waterfront Update',
      desc: 'Kolathur welcomes Retteri Lake Park with landscaped spaces, walking tracks, and vibrant kids zones, quickly becoming a Trending Chennai family attraction.',
      url: 'https://www.superchennai.com/trending-chennai/retteri-lake-park',
    },
  },
  {
    id: 62326,
    name: 'Tamil Culture Museum Moves One Step Closer in Mamallapuram',
    slug: 'tamil-culture-museum-mamallapuram-2026',
    para: 'Trending Chennai Update 2026',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Project Tender Released',
    TrendingCalendarCategory: 'Culture | Development | Heritage',
    Homeimage: '/images/trendingChennai/culture-museum-img1.jpg',
    image: '/images/trendingChennai/inner-page-img2.png',
    link: '/trending-chennai/tamil-culture-museum-mamallapuram-2026',
    duration: 'Development Phase',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Cultural Heritage | Museum Development',
    venue: 'Mamallapuram, Tamil Nadu',
    trendingDetails: `
<p>
A <b>₹93.5 crore</b> cultural dream is taking shape in <b>Mamallapuram</b> — a landmark museum dedicated to celebrating the richness of Tamil history, art, architecture, literature, and the many influences that shaped this civilisation.
</p>

<p>
The tender for the <b>Tamil Culture Museum</b> has now been officially released, moving the project from vision to action. This marks a major milestone in creating a contemporary cultural space that tells Tamil stories through <b>interactive experiences, modern design, and immersive installations</b> rather than traditional text-heavy displays.
</p>

<p>
Mamallapuram already stands as a global heritage symbol with its ancient monuments and artistic legacy. Soon, it could also become home to a museum that captures the <b>entire journey of Tamil culture in one place</b>, becoming a major attraction for tourists, researchers, and culture lovers.
</p>

<h4>📍 Project Highlights</h4>
<ul>
  <li>Location: Mamallapuram, Tamil Nadu</li>
  <li>Project Cost: ₹93.5 Crore</li>
  <li>Concept: Interactive, technology-driven museum experience</li>
  <li>Theme: Tamil history, literature, art, architecture & culture</li>
  <li>Status: Tender Released (Development Begins)</li>
</ul>

<p>
🌟 This museum aims to be a cultural milestone — preserving heritage while embracing contemporary storytelling for future generations.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Museum Development in Mamallapuram | Tamil Culture Museum',
      desc: 'Trending Chennai update: A new Tamil culture museum development begins in Mamallapuram, featuring interactive exhibits, modern design, and a ₹93.5 crore investment.',
      url: 'https://www.superchennai.com/trending-chennai/museum-development-mamallapuram',
    },
  },
  {
    id: 112424234,
    name: 'Pedestrian Skywalk Progress at Vadapalani Metro Corridor',
    slug: 'vadapalani-skywalk-metro-corridor-2026',
    para: 'Trending Chennai Metro Connectivity Update 2026',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Work in Progress',
    TrendingCalendarCategory: 'Metro | Connectivity | Infrastructure',
    Homeimage: '/images/trendingChennai/inner-page-vadapalanimetro-img.jpg',
    image: '/images/trendingChennai/inner-page-vadapalanimetro-img.jpg',
    link: '/trending-chennai/vadapalani-skywalk-metro-corridor-2026',
    duration: 'Under Construction',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Urban Transport | Metro Development',
    venue: 'Vadapalani, Chennai',
    trendingDetails: `
<p>
Construction of the new <b>pedestrian skywalk</b> connecting the <b>Vadapalani Metro Station</b> with the upcoming <b>Phase-2 station</b> is progressing steadily. This elevated walkway is set to provide passengers with a seamless, safe, and weather-protected connection between the two major metro corridors.
</p>

<p>
Located in one of Chennai’s busiest transit hubs, the skywalk will help <b>ease commuter movement</b>, reduce road-level congestion, and offer a smooth interchange experience for thousands of daily riders.
</p>

<p>
Once completed, this upgraded connectivity link will play a key role in enhancing the overall efficiency of the expanding Chennai Metro network — delivering <b>faster accessibility</b> and improved passenger convenience.
</p>

<h4>📍 Project Highlights</h4>
<ul>
  <li>Location: Vadapalani, Chennai</li>
  <li>Purpose: Seamless connection between Phase-1 & Phase-2 metro corridors</li>
  <li>Type: Elevated pedestrian skywalk</li>
  <li>Status: Construction in Progress</li>
  <li>Benefit: Safer, faster, and hassle-free commuter movement</li>
</ul>

<p>
🚇 This skywalk will become a major connectivity booster for the Vadapalani transit zone, supporting smoother metro interchange and daily travel.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Vadapalani Skywalk | Metro Corridor Connectivity Update',
      desc: 'The Vadapalani skywalk near Vadapalani is progressing steadily, improving metro corridor access with safer movement. Trending Chennai update included.',
      url: 'https://www.superchennai.com/trending-chennai/vadapalani-skywalk-update',
    },
  },
  {
    id: 122323,
    name: 'Kilambakkam Terminus Sets a New Standard',
    slug: 'kilambakkam-modern-bus-terminus-2026',
    para: 'Trending Chennai Travel Infrastructure 2026',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Now Open',
    TrendingCalendarCategory: 'Travel | Infrastructure | Public Transport',
    Homeimage: '/images/trendingChennai/inner-page-kilambakkam-terminus.jpg',
    image: '/images/trendingChennai/inner-page-kilambakkam-terminus.jpg',
    link: '/trending-chennai/kilambakkam-modern-bus-terminus-2026',
    duration: 'Operational',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Travel Hub | Public Transport',
    venue: 'Kilambakkam, Chennai',
    trendingDetails: `
<p>
The newly developed <b>Kilambakkam Bus Terminus</b> is setting a remarkable benchmark for travel infrastructure in Chennai. Stepping inside feels almost like entering an airport — thanks to its expansive interiors, polished design, and efficient passenger movement systems.
</p>

<p>
The scale and cleanliness of the terminus, paired with modern amenities, offer a significantly upgraded travel experience for commuters heading across Tamil Nadu and beyond. From organized bays to waiting lounges, the entire space reflects a next-level approach to bus travel.
</p>

<p>
This new hub not only decongests the city but also elevates comfort and convenience, making Kilambakkam one of Chennai’s proudest infrastructure additions.
</p>

<h4>📍 Terminus Highlights</h4>
<ul>
  <li>Location: Kilambakkam, Chennai</li>
  <li>Design: Airport-style interiors with spacious walkways</li>
  <li>Amenities: Clean, modern facilities & improved passenger comfort</li>
  <li>Function: Major hub for statewide and intercity bus services</li>
  <li>Status: Fully Operational</li>
</ul>

<p>
🚌 The Kilambakkam terminus reflects Chennai’s commitment to modern, world-class public transport infrastructure.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Kilambakkam Bus Terminus | Chennai’s New Travel Hub',
      desc: 'The Kilambakkam bus terminus in Kilambakkam offers modern, airport-style interiors and stands out in Trending Chennai as a big upgrade to the city’s travel comfort.',
      url: 'https://www.superchennai.com/trending-chennai/kilambakkam-modern-bus-terminus',
    },
  },
  {
    id: 12313,
    name: 'Chennai Unveils Its Own Iconic Super-Tree Tower',
    slug: 'musical-tower-kalaignar-centenary-park-2026',
    para: 'Trending Chennai Landmark Update 2026',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'New Landmark Revealed',
    TrendingCalendarCategory: 'Public Space | Landmark | Tourism',
    Homeimage: '/images/trendingChennai/inner-page-super-tree-tower.jpg',
    image: '/images/trendingChennai/inner-page-super-tree-tower.jpg',
    link: '/trending-chennai/musical-tower-kalaignar-centenary-park-2026',
    duration: 'Open to Public',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'City Landmark | Tourism',
    venue: 'Kalaignar Centenary Park, Chennai',
    trendingDetails: `
<p>
Chennai has unveiled its very own <b>super-tree style tower</b>, standing eight storeys tall inside the vibrant <b>Kalaignar Centenary Park</b>. This iconic structure is quickly becoming one of the city’s most eye-catching landmarks.
</p>

<p>
Featuring a spectacular <b>360° glass viewing gallery</b> and an <b>open terrace deck</b>, the tower offers breathtaking skyline views — especially stunning during nighttime when the city lights come alive.
</p>

<p>
This modern viewing tower promises to completely redefine how Chennai experiences public spaces, blending design, recreation, and tourism into a single unforgettable attraction.
</p>

<h4>📍 Tower Highlights</h4>
<ul>
  <li>Location: Kalaignar Centenary Park, Chennai</li>
  <li>Height: Eight-storey super-tree inspired structure</li>
  <li>Features: 360° glass viewing gallery & open terrace deck</li>
  <li>Experience: Stunning day & night skyline views</li>
  <li>Status: Newly Opened</li>
</ul>

<p>
🌃 With its modern design and experiential viewpoint, this musical-style tower is set to become one of Chennai’s top must-visit spots.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Musical Tower | Chennai’s New Skyline Attraction',
      desc: 'The musical tower at Kalaignar Centenary Park is emerging as a standout landmark with its viewing deck and modern design, gaining attention across Trending Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/musical-tower-kalaignar-centenary-park',
    },
  },
  {
    id: 1121234,
    name: 'A New Chapter Along the Cooum: Port–Maduravoyal Expressway Rising',
    slug: 'port-maduravoyal-expressway-chennai-2026',
    para: 'Trending Chennai Infrastructure Update 2026',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Construction in Full Swing',
    TrendingCalendarCategory: 'Infrastructure | Expressway | Connectivity',
    Homeimage: '/images/trendingChennai/inner-page-chennai;s-nxt.jpg',
    image: '/images/trendingChennai/inner-page-chennai;s-nxt.jpg',
    link: '/trending-chennai/port-maduravoyal-expressway-chennai-2026',
    duration: 'Under Construction',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Urban Infrastructure | Transport Development',
    venue: 'Chennai Port – Maduravoyal Corridor',
    trendingDetails: `
<p>
A massive transformation is unfolding along the <b>Cooum River</b> as the <b>Port–Maduravoyal Elevated Expressway</b> continues to rise steadily. Watching this future-defining project take shape in real time is nothing short of incredible.
</p>

<p>
Stretching a total of <b>20.6 km</b>, this expressway is far more than just a new road — it is a crucial link that will <b>boost the efficiency of Chennai Port</b>, ease traffic congestion, and redefine connectivity across the city.
</p>

<p>
Once completed, this elevated corridor will streamline <b>cargo movement</b>, reduce travel delays, and open up smoother traffic flow for thousands of daily users. Chennai is gearing up for a major upgrade — and it’s happening right here along the Cooum.
</p>

<h4>📍 Project Highlights</h4>
<ul>
  <li>Location: Chennai Port to Maduravoyal</li>
  <li>Total Length: 20.6 km</li>
  <li>Purpose: Improve port connectivity & reduce city congestion</li>
  <li>Benefit: Faster cargo movement & smoother city travel</li>
  <li>Status: Construction Progressing Rapidly</li>
</ul>

<p>
🌊📈 This expressway is set to become one of Chennai’s most impactful infrastructure developments in recent years.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Port Maduravoyal Expressway | Chennai Port Connectivity Upgrade',
      desc: 'The Port Maduravoyal expressway from Chennai Port to Maduravoyal is moving ahead fast, easing traffic and aiding cargo flow in Trending Chennai updates.',
      url: 'https://www.superchennai.com/trending-chennai/port-maduravoyal-expressway-chennai',
    },
  },
  {
    id: 8345345,
    name: 'FinTech City at Nandambakkam Races Toward Completion',
    slug: 'fintech-city-nandambakkam-2026',
    para: 'Trending Chennai Tech Development 2026',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Construction Nearing Completion',
    TrendingCalendarCategory: 'Technology | Infrastructure | Development',
    Homeimage: '/images/trendingChennai/inner-page-fintech.jpg',
    image: '/images/trendingChennai/inner-page-fintech.jpg',
    link: '/trending-chennai/fintech-city-nandambakkam-2026',
    duration: 'Project in Final Phase',
    ageRestriction: 'Open for All',
    language: 'English | Tamil',
    genre: 'Tech Hub | Infrastructure Development',
    venue: 'Nandambakkam, Chennai',
    trendingDetails: `
<p>
<b>FinTech City</b> in <b>Nandambakkam</b> is rapidly moving toward completion, with most of its major building structures now in the finishing stage. This ambitious project is set to become one of Chennai’s most significant innovation clusters, attracting global fintech firms, emerging startups, and digital service providers.
</p>

<p>
Strategically located near key commercial corridors, the FinTech City campus features <b>modern office towers</b>, collaborative workspaces, advanced digital infrastructure, and a futuristic design aimed at supporting a fully technology-driven business ecosystem.
</p>

<p>
With construction progressing at high speed, officials confirm that the launch is now close. Once operational, this tech hub will play a crucial role in strengthening Chennai’s position as a fast-growing technology powerhouse.
</p>

<h4>📍 Project Highlights</h4>
<ul>
  <li>Location: Nandambakkam, Chennai</li>
  <li>Purpose: Global FinTech & Digital Innovation Hub</li>
  <li>Features: Modern office towers, shared spaces & digital-ready infrastructure</li>
  <li>Status: Construction in Final Phase</li>
  <li>Impact: Boost to finance, analytics, digital services & emerging tech sectors</li>
</ul>

<p>
🚀 FinTech City is set to create new opportunities, attract global investments, and redefine Chennai’s digital growth story.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'FinTech City Nandambakkam | Chennai’s Emerging Tech Hub',
      desc: 'Trending Chennai update: FinTech City Nandambakkam is nearing completion, evolving into a modern digital hub for global fintech firms and startups.',
      url: 'https://www.superchennai.com/trending-chennai/fintech-city-nandambakkam',
    },
  },
  {
    id: 94654,
    name: 'Poonamallee Depot Completed and Officially Handed Over',
    slug: 'poonamallee-depot-chennai-metro-phase-2-2026',
    para: 'Trending Chennai Infrastructure Update 2026',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Completed & Handed Over',
    TrendingCalendarCategory: 'Metro Rail | Infrastructure | Development',
    Homeimage: '/images/trendingChennai/inner-page- Poonamallee Depo.jpg',
    image: '/images/trendingChennai/inner-page- Poonamallee Depo.jpg',
    link: '/trending-chennai/poonamallee-depot-chennai-metro-phase-2-2026',
    duration: 'Operational',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Urban Transport | Metro Infrastructure',
    venue: 'Poonamallee, Chennai',
    trendingDetails: `
<p>
The construction of the <b>Poonamallee Depot</b> under the <b>Chennai Metro Phase-2</b> network is now fully complete, and the facility has been officially handed over for operations. Spread across a massive <b>42 acres</b>, this advanced depot is equipped to support <b>26 three-car and six-car driverless trains</b> that will run along the upcoming <b>Poonamallee–Light House</b> corridor.
</p>

<p>
This marks a major milestone in Chennai’s metro expansion, bringing the city one step closer to enhanced connectivity between <b>Poonamallee</b> and core areas of <b>Chennai</b>. With world-class infrastructure and automation-ready systems, the depot will ensure smoother, smarter, and more efficient metro operations in the years ahead.
</p>

<h4>📍 Depot Highlights</h4>
<ul>
  <li>Location: Poonamallee, Chennai</li>
  <li>Area: 42 Acres</li>
  <li>Supports: 26 three-car & six-car driverless trains</li>
  <li>Corridor: Poonamallee – Light House (Phase 2)</li>
  <li>Status: Construction Completed & Handed Over</li>
</ul>

<p>
🚇 This is a key step forward in Chennai Metro’s Phase-2 development, boosting the city’s long-term mobility and public transport efficiency.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai Metro Depot – Phase 2 Upgrade & Operations',
      desc: 'The Chennai metro depot under Phase 2 is nearing completion with new facilities for driverless trains and improved connectivity. Trending Chennai update included.',
      url: 'https://www.superchennai.com/trending-chennai/chennai-metro-depot-phase-2-update',
    },
  },
  {
    id: 102323,
    name: 'Global Sports City Foundations Laid at Semmencherri',
    slug: 'global-sports-city-semmencherry-2026',
    para: 'Trending Chennai Sports Development 2026',
    TrendingCalendarMonth: 'February 2026',
    TrendingCalendarTime: 'Foundation Stone Laid',
    TrendingCalendarCategory: 'Sports | Infrastructure | Development',
    Homeimage: '/images/trendingChennai/inner-page-globalsports.jpg',
    image: '/images/trendingChennai/inner-page-globalsports.jpg',
    link: '/trending-chennai/global-sports-city-semmencherry-2026',
    duration: 'Project in Initial Phase',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Sports Infrastructure | Urban Development',
    venue: 'Semmencherri, OMR, Chennai',
    trendingDetails: `
<p>
Chennai has taken a major leap in its sports development journey as the foundation stone for the <b>₹261-crore Global Sports City</b> was officially laid by Hon. Chief Minister <b>M. K. Stalin</b> in <b>Semmencherri</b>, located along the fast-growing OMR stretch.
</p>

<p>
This ambitious world-class sports facility is designed to uplift training standards, create stronger pathways for athletes, and support the growing sports culture across Tamil Nadu. Once completed, the centre will play a key role in nurturing emerging talent and shaping the next generation of sporting champions.
</p>

<p>
The Global Sports City aims to integrate modern infrastructure, advanced training zones, and multi-sport amenities, further positioning Chennai as a rising destination for national and international sports development.
</p>

<h4>📍 Project Highlights</h4>
<ul>
  <li>Location: Semmencherri, OMR, Chennai</li>
  <li>Project Cost: ₹261 Crore</li>
  <li>Purpose: World-class multi-sport training & development facility</li>
  <li>Status: Foundation Stone Laid</li>
  <li>Impact: Boost to athletes, training standards & sports opportunities</li>
</ul>

<p>
🏅 This landmark project strengthens Tamil Nadu’s commitment to sports excellence, supporting athletes with upgraded infrastructure and future-ready facilities.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Global Sports City | Semmencherry Sports Hub Update',
      desc: 'The Global Sports City in Semmencherry is Trending Chennai news, building a modern sports hub with upgraded facilities for athletes across Tamil Nadu.',
      url: 'https://www.superchennai.com/trending-chennai/global-sports-city-chennai',
    },
  },
  {
    id: 102324,
    name: 'Lake Boating in Thiruvottiyur – Chennai’s New Weekend Spot',
    slug: 'lake-boating-thiruvottiyur',
    para: 'Trending Chennai Leisure Attraction',
    TrendingCalendarMonth: 'March 2026',
    TrendingCalendarTime: 'Opened to Public',
    TrendingCalendarCategory: 'Tourism | Recreation | Weekend Spots',
    Homeimage:
      '/images/trendingChennai/img-1-New Boating Destination Opens in Thiruvottiyur.jpg',
    image:
      '/images/trendingChennai/img-1-New Boating Destination Opens in Thiruvottiyur.jpg',
    link: '/trending-chennai/lake-boating-thiruvottiyur',
    duration: 'Open Daily',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Boating | Outdoor Recreation | Family Leisure',
    venue: 'Thiruvottiyur, North Chennai',
    trendingDetails: `
<p>
Chennai now has a fresh spot to spend the weekend! A new boating attraction introduced by the <b>Tamil Nadu Tourism Development Corporation</b> has opened in <b>Thiruvottiyur</b> on <b>March 1</b>, bringing a lively new recreational experience to the city.
</p>

<p>
Visitors can enjoy a variety of boating options including <b>speed boats, relaxing pedal boats, and water scooters</b>, making it an exciting destination for both adventure seekers and families looking to unwind by the water.
</p>

<p>
The boating area sits beside a large scenic waterbody located close to the railway tracks, where every passing train adds a unique charm to the surroundings and enhances the overall lakeside experience.
</p>

<p>
The experience doesn’t stop with boating. The area also features <b>authentic Burma food stalls</b> serving delicious local dishes that perfectly complement an evening outing by the lake.
</p>

<h4>📍 Boating Spot Highlights</h4>
<ul>
  <li>Location: Thiruvottiyur, North Chennai</li>
  <li>Activities: Speed Boats, Pedal Boats, Water Scooters</li>
  <li>Atmosphere: Scenic waterbody with sunset views</li>
  <li>Food: Local Burma food stalls nearby</li>
  <li>Ideal For: Families, friends, and weekend visitors</li>
</ul>

<p>
With <b>affordable prices, refreshing sea breeze, and beautiful sunset views</b>, this new boating destination is quickly becoming a popular weekend hangout spot in North Chennai.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Lake Boating in Thiruvottiyur – Chennai’s New Weekend Spot',
      desc: 'Lake boating in Thiruvottiyur offers speed boats, pedal boats and scenic sunset views, emerging as a fresh leisure attraction in Trending Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/lake-boating-thiruvottiyur',
    },
  },
  {
    id: 102325,
    name: 'PlayStation Store Chennai – New Gaming Hub in Anna Nagar',
    slug: 'playstation-store-chennai-anna-nagar',
    para: 'Trending Chennai Gaming & Entertainment',
    TrendingCalendarMonth: 'March 2026',
    TrendingCalendarTime: 'Opened to Public',
    TrendingCalendarCategory: 'Gaming | Retail | Entertainment',
    Homeimage:
      '/images/trendingChennai/img-2-New PlayStation Gaming Store Opens in Anna Nagar.jpg',
    image:
      '/images/trendingChennai/img-2-New PlayStation Gaming Store Opens in Anna Nagar.jpg',
    link: '/trending-chennai/playstation-store-chennai-anna-nagar',
    duration: 'Open Daily',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Gaming | Technology | Entertainment',
    venue: 'Anna Nagar, Chennai',
    trendingDetails: `
<p>
Great news for gaming fans in Chennai! A brand-new store dedicated to <b>PlayStation gaming</b> and immersive setups has opened in <b>Anna Nagar</b>, creating an exciting hub for gamers in the city.
</p>

<p>
The store features a wide range of <b>PlayStation consoles, gaming accessories, and advanced gaming setups</b>, offering enthusiasts a chance to explore the latest gaming technology and experiences under one roof.
</p>

<p>
Visitors can discover the newest games, try out powerful gaming environments, and check out premium accessories designed to enhance the gaming experience for both casual and hardcore gamers.
</p>

<h4>🎮 Store Highlights</h4>
<ul>
  <li>Location: Anna Nagar, Chennai</li>
  <li>Products: PlayStation consoles & gaming accessories</li>
  <li>Experience: Immersive gaming setups</li>
  <li>Community: A new hub for Chennai’s gaming enthusiasts</li>
  <li>Ideal For: Gamers, tech lovers, and gaming communities</li>
</ul>

<p>
For gamers in Chennai, this new destination in <b>Anna Nagar</b> is the perfect place to explore the world of PlayStation, discover new games, and connect with the city’s growing gaming community.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'PlayStation Store Chennai – New Gaming Hub in Anna Nagar',
      desc: 'The playstation store chennai in Anna Nagar offers consoles, accessories and immersive gaming setups, emerging as a new hotspot in Trending Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/playstation-store-chennai-anna-nagar',
    },
  },
  {
    id: 102326,
    name: 'AC Bus Stop Chennai – First Premium Shelter at Retteri',
    slug: 'ac-bus-stop-retteri-chennai',
    para: 'Trending Chennai Transport Upgrade',
    TrendingCalendarMonth: 'March 2026',
    TrendingCalendarTime: 'Opened to Public',
    TrendingCalendarCategory: 'Transport | Infrastructure | Public Facilities',
    Homeimage:
      '/images/trendingChennai/img-3-Chennai’s First AC Bus Shelter Opens at Retteri Junction-3.jpg',
    image:
      '/images/trendingChennai/img-3-Chennai’s First AC Bus Shelter Opens at Retteri Junction-3.jpg',
    link: '/trending-chennai/ac-bus-stop-retteri-chennai',
    duration: 'Operational Daily',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Public Transport | Urban Infrastructure | Commuter Facilities',
    venue: 'Retteri Junction, Kolathur, Chennai',
    trendingDetails: `
<p>
A brand-new commuter upgrade has arrived at <b>Retteri Junction</b>. People travelling through <b>Kolathur</b> can now enjoy a much more comfortable wait with Chennai’s <b>first premium air-conditioned bus shelter</b>.
</p>

<p>
This modern facility is the <b>first among four upgraded bus shelters</b> planned across the city, designed to improve daily commuting comfort for bus passengers.
</p>

<p>
The shelter provides a cool and relaxing waiting area, helping commuters escape the intense Chennai heat while waiting for their buses.
</p>

<h4>🚌 Shelter Features</h4>
<ul>
  <li>Air-conditioned waiting space for commuters</li>
  <li>Comfortable seating for up to 78 passengers</li>
  <li>Mobile charging points for convenience</li>
  <li>Neatly landscaped walkway around the shelter</li>
</ul>

<p>
More upgraded shelters are expected to open soon in <b>Royapuram, Wall Tax Road, and Perambur</b>, bringing improved public transport infrastructure and a better commuting experience for Chennai’s bus users.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'AC Bus Stop Chennai – First Premium Shelter at Retteri',
      desc: 'The ac bus stop at Retteri Junction offers air-conditioned seating, charging points and modern facilities, emerging as a commuter upgrade in Trending Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/ac-bus-stop-retteri-chennai',
    },
  },
  {
    id: 102327,
    name: 'Chennai Electric Buses – New Low-Floor Fleet Launched',
    slug: 'chennai-electric-buses',
    para: 'Trending Chennai Transport Upgrade',
    TrendingCalendarMonth: 'March 2026',
    TrendingCalendarTime: 'Fleet Launched',
    TrendingCalendarCategory: 'Transport | Public Infrastructure | Sustainability',
    Homeimage: '/images/trendingChennai/ac-bus-trending-chennai.jpeg',
    image: '/images/trendingChennai/ac-bus-trending-chennai.jpeg',
    link: '/trending-chennai/chennai-electric-buses',
    duration: 'Operational Across Chennai',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Public Transport | Electric Mobility | Urban Development',
    venue: 'Chennai',
    trendingDetails: `
<p>
Chennai’s public transport system has received a major boost as <b>Deputy Chief Minister Udhayanidhi Stalin</b> inaugurated the renovated workshop at <b>Chennai Central</b> and officially flagged off the operations of <b>100 new low-floor AC buses and 45 low-floor electric buses</b> for the city.
</p>

<p>
The introduction of these buses aims to enhance commuter comfort and modernize the city’s public transport network while supporting environmentally friendly mobility solutions.
</p>

<p>
Low-floor buses make boarding easier for passengers, including senior citizens and people with disabilities, while the electric buses contribute to reducing emissions and improving air quality across Chennai.
</p>

<h4>🚌 Fleet Highlights</h4>
<ul>
  <li>100 new low-floor air-conditioned buses introduced</li>
  <li>45 low-floor electric buses added to the fleet</li>
  <li>Renovated workshop inaugurated at Chennai Central</li>
  <li>Focus on eco-friendly and comfortable transport</li>
</ul>

<p>
This initiative marks an important step toward building a <b>modern, sustainable, and commuter-friendly public transport system</b> for the growing population of Chennai.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai Electric Buses – New Low-Floor Fleet Launched',
      desc: 'The chennai electric buses launched with new low-floor AC buses aim to improve eco-friendly transport and commuter comfort, featured in Trending Chennai updates.',
      url: 'https://www.superchennai.com/trending-chennai/chennai-electric-buses',
    },
  },
  {
    id: 102328,
    name: 'Chennai MTC Premium Gold AC Electric Buses Launched',
    slug: 'mtc-premium-gold-ac-electric-buses',
    para: 'Premium Electric Bus Service in Chennai',
    TrendingCalendarMonth: 'March 2026',
    TrendingCalendarTime: 'Bus Service Launch',
    TrendingCalendarCategory: 'Transport | Electric Mobility | Public Infrastructure',
    Homeimage: '/images/trendingChennai/MTC_bus.jpeg',
    image: '/images/trendingChennai/MTC_bus.jpeg',
    link: '/trending-chennai/mtc-premium-gold-ac-electric-buses',
    duration: 'Operational on Select Routes',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Public Transport | Electric Mobility | City Infrastructure',
    venue: 'Chennai',
    trendingDetails: `
<p>
Chennai’s <b>Metropolitan Transport Corporation (MTC)</b> has introduced a new fleet of <b>Premium Gold AC Electric Buses</b> to improve the comfort and efficiency of city travel. The buses were officially unveiled on <b>March 11, 2026</b> as part of the city’s initiative to modernize public transport.
</p>

<p>
These new buses feature a <b>low-floor design</b> for easy boarding, fully <b>air-conditioned interiors</b>, and <b>plush cushioned seating</b> to offer a more comfortable commuting experience. With a striking <b>gold exterior livery</b>, the buses stand out as a premium addition to Chennai’s public transport system.
</p>

<p>
Unlike regular services, the Premium Gold buses operate as <b>limited-stop routes</b>, ensuring faster travel across key parts of the city while maintaining high levels of passenger comfort.
</p>

<h4>🚌 Key Features</h4>
<ul>
  <li>Low-floor electric buses with full air-conditioning</li>
  <li>Premium cushioned seating for enhanced comfort</li>
  <li>Modern gold exterior design for a premium look</li>
  <li>Limited-stop routes for faster city travel</li>
</ul>

<h4>📍 Example Routes</h4>
<ul>
  <li>Route <b>P570S</b> connects <b>Siruseri IT Park</b> to <b>MGR Koyambedu (CMBT)</b></li>
  <li>Route <b>P91</b> links <b>Thiruvanmiyur</b> with the <b>Kilambakkam KCBT terminus</b></li>
  <li>These routes improve connectivity between <b>key residential areas, IT hubs, and major transit points</b> across Chennai</li>
</ul>

<p>
The launch of these electric buses highlights Chennai’s commitment to <b>eco-friendly transport, reduced emissions, and improved commuter experience</b>, making city travel more sustainable and comfortable.
</p>
`,
    TrendingLink: 'https://www.chennaione.in/',
    YoutubeLink: '',
    meta: {
      title: 'Premium Bus by MTC: Chennai Rolls Out Gold Electric AC Service',
      desc: 'Trending Chennai update: MTC bus rolls out premium bus service with gold AC electric buses, WiFi, comfortable seating and limited stops for faster city travel.',
      url: 'https://www.superchennai.com/trending-chennai/mtc-premium-gold-ac-electric-buses',
    },
  },
  {
    id: 102333,
    name: 'Chennai Metro Introduces Conductor-Free Mini Buses',
    slug: 'chennai-metro-mini-buses',
    para: 'New Last-Mile Connectivity in Chennai',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Announced',
    TrendingCalendarCategory: 'Transport | City Updates',
    Homeimage: '/images/trendingChennai/aayapakkamMINI.jpg',
    image: '/images/trendingChennai/aayapakkamMINI.jpg',
    link: '/trending-chennai/chennai-metro-mini-buses',
    duration: 'N/A',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Public Transport | City Infrastructure',
    venue: 'Chennai',
    trendingDetails: `
<p>
Chennai is set to improve its last-mile connectivity with a new initiative! 🚌
</p>

<p>
<b>Chennai Metro Rail Limited</b> is introducing 220 mini buses that will operate without conductors and support fully cashless travel.
</p>

<p>
These mini buses will run on short routes of about 6–8 km, connecting key areas like Koyambedu, Thirumangalam, Meenambakkam, Nanganallur, Ashok Nagar, Saidapet, and Little Mount.
</p>

<p>
The initiative aims to provide faster and more convenient travel within neighbourhoods, making daily commutes smoother for passengers.
</p>

<p>
Plan your travel and look forward to improved connectivity across the city.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai Metro Mini Buses | New Last-Mile Connectivity Plan',
      desc: 'Mini buses introduced by Chennai Metro Rail Limited will connect nearby areas with short 6–8 km routes, offering conductor-free and cashless travel for commuters.',
      url: 'https://www.superchennai.com/trending-chennai/chennai-metro-mini-buses',
    },
  },
  {
    id: 102334,
    name: 'Ayapakkam Park: Chennai’s Calm Escape',
    slug: 'ayapakkam-park',
    para: 'Peaceful Park in West Chennai',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Now Open',
    TrendingCalendarCategory: 'Parks | Recreation | Family Spots',
    Homeimage: '/images/trendingChennai/BIG-IMG-2-PARK.jpg',
    image: '/images/trendingChennai/BIG-IMG-2-PARK.jpg',
    link: '/trending-chennai/ayapakkam-park',
    duration: 'Open Daily',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Parks | Walking | Outdoor Recreation',
    venue: 'Ayapakkam, Chennai',
    trendingDetails: `
<p>
Many people in Chennai are still unaware of this beautiful park 🌳✨
</p>

<p>
<b>Ayapakkam Park</b> is a spacious and peaceful place, perfect for relaxation or daily exercise.
</p>

<p>
The park features long walking tracks, jogging paths, kids’ play areas, and courts for volleyball and shuttlecock.
</p>

<p>
You can also find calm spots for yoga and meditation, along with attractive statues like Buddha and Thiruvalluvar, making it a great place for photos.
</p>

<p>
With senior-friendly seating and a quiet atmosphere, it offers the perfect escape from the city’s busy life.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Ayapakkam Park | Best Walking Park in West Chennai',
      desc: 'Ayapakkam Park in Chennai offers walking tracks, play areas, sports courts, and quiet spots for yoga and relaxation, making it a refreshing escape from city life.',
      url: 'https://www.superchennai.com/trending-chennai/ayapakkam-park',
    },
  },
  {
    id: 102335,
    name: 'Thangal Eri Park Reopens as a Refreshed Recreational Spot in Chennai',
    slug: 'thangal-eri-park-ambattur',
    para: 'Refurbished Park in Ambattur',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Now Open',
    TrendingCalendarCategory: 'Parks | Recreation | Family Spots',
    Homeimage: 'https://pbs.twimg.com/media/HEjtQlMbQAEQTic.jpg',
    image: 'https://pbs.twimg.com/media/HEjtQlMbQAEQTic.jpg',
    link: '/trending-chennai/thangal-eri-park-repones-ambattur-chennai-',
    duration: 'Open Daily',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Parks | Walking | Boating | Outdoor Recreation',
    venue: 'Ambattur, Chennai',
    trendingDetails: `
<p>
<b>Thangal Eri Park</b> in Ambattur has been recently refurbished and transformed into a refreshing recreational destination 🌿✨
</p>

<p>
The park now features upgraded landscapes, improved walking paths, and a newly introduced boating facility.
</p>

<p>
With its serene lake views and enhanced amenities, it has become an ideal spot for families, fitness enthusiasts, and nature lovers.
</p>

<p>
Visitors can enjoy peaceful surroundings, outdoor activities, and relaxing moments close to nature.
</p>

<p>
This redevelopment adds to Chennai’s growing list of eco-friendly parks and attractive leisure destinations.
</p>
`,
    TrendingLink:
      'https://www.google.com/maps/place/Thangal+Park/@13.1245958,80.1594998,17z',
    YoutubeLink: '',
    meta: {
      title: 'Thangal Eri Park Reopens | Refurbished Park in Ambattur Chennai',
      desc: 'Thangal Eri Park in Ambattur now features improved pathways, scenic lake views, and boating, making it a peaceful recreational destination in Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/thangal-eri-park-repones-ambattur-chennai-',
    },
  },
  {
    id: 102336,
    name: 'New Electric Bus Hub Opens at Tondiarpet-1 Electric Bus Depot',
    slug: 'tondiarpet-electric-bus-depot',
    para: 'Chennai’s New Electric Bus Hub',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Now Open',
    TrendingCalendarCategory: 'Infrastructure | Transport | City Development',
    Homeimage:
      'https://media.assettype.com/dt-next%2Fimport%2Fh-upload%2F2025%2F06%2F27%2F867944-p15r-1.jpg?rect=0%2C28%2C1500%2C844',
    image:
      'https://media.assettype.com/dt-next%2Fimport%2Fh-upload%2F2025%2F06%2F27%2F867944-p15r-1.jpg?rect=0%2C28%2C1500%2C844',
    link: '/trending-chennai/tondiarpet-bus-depot-electric-bus-hub',
    duration: 'Operational',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Transport | Electric Vehicles | Public Infrastructure',
    venue: 'Tondiarpet, Chennai',
    trendingDetails: `
<p>
Welcome to the future of MTC transport! ⚡🚌 The newly upgraded <b>Tondiarpet-1 Electric Bus Depot</b> now stands as a world-class public transport hub in Chennai.
</p>

<p>
<b>What’s new at Tondiarpet?</b>
</p>

<p>
• ⚡ <b>Electric Hub:</b> The depot houses around 100 low-floor electric buses, including AC and Deluxe services.
</p>

<p>
• 🚿 <b>Smart Technology:</b> A modern high-speed automatic bus washing system keeps the fleet clean and efficient.
</p>

<p>
• 🔋 <b>EV Charging Facility:</b> Large-scale electric charging infrastructure ensures smooth daily operations.
</p>

<p>
• 🏗️ <b>Upgraded Infrastructure:</b> A ₹33-crore redevelopment with air-conditioned staff rest areas and well-designed passenger bays.
</p>

<p>
This upgrade marks a major step toward sustainable and modern public transport in Chennai, especially benefiting North Chennai residents.
</p>
`,
    TrendingLink:
      'https://www.google.com/maps/place/MTC+DEPOT+TONDIARPET+1/data=!4m2!3m1!1s0x0:0xcc784af39669dc93',
    YoutubeLink: '',
    meta: {
      title: 'Tondiarpet Bus Depot | Chennai’s New Electric Bus Hub',
      desc: 'Tondiarpet bus depot transforms into an electric bus hub with EV charging infrastructure, modern amenities, and improved public transport services in Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/tondiarpet-bus-depot-electric-bus-hub',
    },
  },
  {
    id: 102337,
    name: 'Marina Beach Introduces Smart Plastic Waste Solution',
    slug: 'marina-beach-plastic-recycling',
    para: 'Eco-Friendly Initiative at Marina Beach',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Ongoing',
    TrendingCalendarCategory: 'Environment | Sustainability | Public Initiative',
    Homeimage: '/images/merina-beac-celebrate-new.jpeg',
    image: '/images/merina-beac-celebrate-new.jpeg',
    link: '/trending-chennai/plastic-bottle-recycling-chennai-marina-beach',
    duration: 'Ongoing Initiative',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Recycling | Sustainability | Public Awareness',
    venue: 'Marina Beach, Chennai',
    trendingDetails: `
<p>
At <b>Marina Beach</b>, a new plastic waste management initiative is transforming how pollution is handled along the coastline ♻️🌊
</p>

<p>
The <b>“Waste to Valuable”</b> program introduces smart reverse vending machines, allowing visitors to drop used plastic bottles and instantly receive eco-friendly reusable bags 🛍️
</p>

<p>
This initiative focuses on prevention rather than just clean-up, encouraging people to take responsibility for waste disposal.
</p>

<p>
Families, children, and local vendors are actively participating, making it a strong example of community-driven environmental conservation 🌱
</p>

<p>
Beyond keeping the beach clean, it promotes long-term habits like reducing single-use plastics and adopting greener alternatives.
</p>

<p>
A simple yet powerful step toward sustainable living in Chennai, proving that small actions can create a big environmental impact.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Plastic Bottle Recycling in Chennai | Marina Beach Eco Drive',
      desc: 'Marina Beach introduces plastic bottle recycling with reverse vending machines, encouraging eco-friendly habits while helping keep the coastline cleaner.',
      url: 'https://www.superchennai.com/trending-chennai/plastic-bottle-recycling-chennai-marina-beach',
    },
  },
  {
    id: 102338,
    name: 'Chennai Unveils Its First 3D-Printed Bus Shelter at Marina Beach',
    slug: '3d-printed-bus-shelter-chennai',
    para: 'Chennai’s First 3D-Printed Bus Stop',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Recently Introduced',
    TrendingCalendarCategory: 'Infrastructure | Innovation | Smart City',
    Homeimage: '/images/trendingChennai/chennai-unveils.jpeg',
    image: '/images/trendingChennai/chennai-unveils.jpeg',
    link: '/trending-chennai/3d-printed-bus-shelter-chennai-marina',
    duration: 'Ongoing Deployment',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Smart Infrastructure | Urban Innovation | Public Transport',
    venue: 'Marina Beach, Chennai',
    trendingDetails: `
<p>
Chennai is stepping into the future of urban design! 🏗️🤖 The <b>Greater Chennai Corporation</b> has introduced the state’s first 3D-printed bus shelter near Marina Beach.
</p>

<p>
<b>Why this innovation stands out:</b>
</p>

<p>
• 🤖 <b>Built with 3D Printing:</b> Large robotic printers created the shelter by layering concrete quickly and precisely.
</p>

<p>
• 🧼 <b>Poster-Resistant Design:</b> The curved and textured surface prevents posters and unwanted advertisements.
</p>

<p>
• 🛡️ <b>Safety Features:</b> Equipped with CCTV cameras and bright LED lighting for better visibility and commuter safety.
</p>

<p>
• 🌱 <b>Sustainable Construction:</b> Reduces material waste while delivering a durable and modern structure.
</p>

<p>
The corporation plans to install around 90 more of these innovative shelters across Chennai, marking a big leap toward smart city infrastructure 🌆
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: '3D Printed Bus Shelter | Chennai’s New Smart Stop at Marina',
      desc: 'Chennai unveils a 3D printed bus shelter near Marina Beach with modern design, CCTV, and LED lighting, showcasing innovative and sustainable city infrastructure.',
      url: 'https://www.superchennai.com/trending-chennai/3d-printed-bus-shelter-chennai-marina',
    },
  },
  {
    id: 102339,
    name: 'Chennai’s Cherry Blossom Season with Tabebuia Rosea',
    slug: 'cherry-blossom-season-tabebuia-rosea-chennai',
    para: 'Chennai’s Hidden Sakura Season',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Seasonal Bloom',
    TrendingCalendarCategory: 'Nature | Seasonal | Trending',
    Homeimage: '/images/trending-april-flower.jpeg',
    image: '/images/trending-april-flower.jpeg',
    link: '/trending-chennai/cherry-blossom-season-tabebuia-rosea',
    duration: 'Short Seasonal Bloom',
    ageRestriction: 'Open for All',
    language: 'N/A',
    genre: 'Nature | Floral | Seasonal Experience',
    venue: 'Across Chennai',
    trendingDetails: `
<p>
Chennai is blooming in shades of pink! 🌸✨ The city’s very own “cherry blossom season” is here, thanks to the stunning <b>Tabebuia rosea</b> trees.
</p>

<p>
<b>About this seasonal spectacle:</b>
</p>

<p>
• 🌸 <b>Not Sakura, but Just as Beautiful:</b> These aren’t Japanese cherry blossoms, but Tabebuia rosea creates the same dreamy pink canopy across the city.
</p>

<p>
• 📸 <b>Instagram-Worthy Views:</b> Streets turn into pastel pink corridors, attracting photographers and nature lovers.
</p>

<p>
• ⏳ <b>Short-Lived Bloom:</b> The flowers last only for a brief period, making it a rare and special sight.
</p>

<p>
<b>🌸 Popular spots to witness the bloom:</b>
</p>

<p>
• Maduravoyal Bypass – A vibrant stretch filled with pink blooms<br>
• Royapettah – Near the police station<br>
• West Mambalam – Especially Veeraswamy Street<br>
• Chennai Bypass (Ambattur stretch) – Rows of flowering trees
</p>

<p>
Step out and enjoy Chennai’s own version of spring magic before the petals fade away 🌆
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Cherry Blossom Season | Tabebuia Rosea | Super Chennai',
      desc: 'Tabebuia rosea marks Chennai’s cherry blossom season each April, covering streets in soft pink blooms and transforming the city into a stunning floral landscape.',
      url: 'https://www.superchennai.com/trending-chennai/cherry-blossom-season-tabebuia-rosea',
    },
  },
  {
    id: 102340,
    name: 'Chennai’s Latest Movie Experience Awaits',
    slug: 'moviemax-pr-mall-theatre-chennai',
    para: 'A New Cinema Experience in Chennai',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Now Showing',
    TrendingCalendarCategory: 'Entertainment | Movies | Trending',
    Homeimage: '/images/trendingchennai-mxmovie.jpeg',
    image: '/images/trendingchennai-mxmovie.jpeg',
    link: '/trending-chennai/moviemax-pr-mall-theatre',
    duration: 'Flexible Show Timings',
    ageRestriction: 'Open for All',
    language: 'Multiple Languages',
    genre: 'Cinema | Entertainment | Experience',
    venue: 'MovieMax, PR Mall, Kondithope (near Sowcarpet)',
    trendingDetails: `
<p>
Chennai has a fresh destination for movie lovers! 🎬✨ Say hello to a brand-new theatre experience at <b>MovieMax in PR Mall, Kondithope</b>, near Sowcarpet.
</p>

<p>
<b>🎟️ Ticket Pricing:</b><br>
Executive – ₹183<br>
Budget – ₹55
</p>

<p>
Looking to level up your movie outing? From the moment you walk into its lounge-style interiors, you’ll notice this is far from a regular cinema. Whether it's a hangout with friends, a family outing, or a date plan, this spot checks all the boxes.
</p>

<p>
<b>✨ What makes it special:</b>
</p>

<p>
• 🛋️ <b>Stylish & Cozy:</b> Two creatively designed screens with over 450 premium, comfortable seats.<br>
• 🎥 <b>Next-Level Visuals & Sound:</b> Experience movies with 4K Laser Christie projection and Dolby 7.1 surround sound.<br>
• 🍿 <b>Food & Snacks:</b> A fully vegetarian food zone with a live kitchen serving pasta, fries, chaat, and more. Don’t miss their unlimited popcorn & Pepsi combo (around ₹499)!<br>
• 🧼 <b>Well-Maintained Spaces:</b> Clean and thoughtfully designed restrooms that enhance the overall experience.
</p>

<p>
Call your movie gang and plan a visit to MovieMax Sowcarpet this weekend! 🎉
</p>

<p>
<a href="https://www.instagram.com/reels/DXGorOFzrTC/" target="_blank">▶️ Click here to watch</a>
</p>
`,
    TrendingLink: 'https://maps.app.goo.gl/o7VQouaFjsArG69Q6',
    YoutubeLink: '',
    meta: {
      title: 'MovieMax PR Mall Theatre: Premium Screens & Affordable Tickets',
      desc: 'MovieMax PR Mall features modern screens, 4K laser projection, Dolby 7.1 surround sound, comfortable seating, and affordable ticket prices for a great movie outing.',
      url: 'https://www.superchennai.com/trending-chennai/moviemax-pr-mall-theatre',
    },
  },
  {
    id: 102341,
    name: 'Mudhalvar Thirumana Maaligai Opens in Chennai for Weddings',
    slug: 'mudhalvar-thirumana-maaligai-chennai',
    para: 'A New Affordable Wedding Hall in Chennai',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Recently Opened',
    TrendingCalendarCategory: 'Lifestyle | Weddings | Trending',
    Homeimage: '/images/trendingChennai/TRENDING-CHENNAI-hall.jpeg',
    image: '/images/trendingChennai/TRENDING-CHENNAI-hall.jpeg',
    link: '/trending-chennai/mudhalvar-thirumana-maaligai-chennai',
    duration: 'Flexible Booking',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Marriage Hall | Government Facility | Lifestyle',
    venue: 'Mudhalvar Thirumana Maaligai, Wall Tax Road, Chennai',
    trendingDetails: `
<p>
Chennai welcomes a new budget-friendly wedding destination! 💍✨ The <b>Mudhalvar Thirumana Maaligai</b> has been officially inaugurated at Wall Tax Road by Tamil Nadu Chief Minister <b>M. K. Stalin</b>.
</p>

<p>
Built with an investment of over ₹18 crore, this modern government marriage hall is designed to make weddings more affordable and accessible for the public.
</p>

<p>
<b>✨ Key Highlights:</b>
</p>

<p>
• 🏛️ <b>Spacious Venue:</b> Seating capacity for 600+ guests, ideal for large gatherings.<br>
• 💸 <b>Budget-Friendly:</b> Designed especially for middle-income families looking for affordable wedding options.<br>
• 🏗️ <b>Modern Infrastructure:</b> Equipped to host multiple wedding functions smoothly with well-planned facilities.<br>
• 📍 <b>Prime Location:</b> Situated at Wall Tax Road, offering easy accessibility in North Chennai.<br>
• 🧼 <b>Clean & Well-Maintained:</b> Ensures a comfortable and hygienic environment for events.
</p>

<p>
If you're planning a wedding in Chennai and looking for a cost-effective yet spacious venue, this new government hall is worth considering! 🎉
</p>

<p>
<a href="https://www.instagram.com/reels/DXOB-aQzSjD/" target="_blank">▶️ Click here to watch</a>
</p>
`,
    TrendingLink: 'https://share.google/8Weo47rVe1otGXy6W',
    YoutubeLink: '',
    meta: {
      title: 'Mudhalvar Thirumana Maaligai: Low-Cost Wedding Hall in Chennai',
      desc: 'Mudhalvar Thirumana Maaligai at Wall Tax Road is a government marriage hall in Chennai offering 600+ seating capacity, modern amenities, and affordable wedding options.',
      url: 'https://www.superchennai.com/trending-chennai/mudhalvar-thirumana-maaligai-chennai',
    },
  },
  {
    id: 102342,
    name: 'New Park Opens in Villivakkam for Fitness & Family Fun',
    slug: 'villivakkam-new-park-agathiyar-nagar',
    para: 'A New Green Space for Fitness & Relaxation in Chennai',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Recently Opened',
    TrendingCalendarCategory: 'Lifestyle | Parks | Trending',
    Homeimage: '/images/trendingChennai/trending-chennai-park.jpeg',
    image: '/images/trendingChennai/trending-chennai-park.jpeg',
    link: '/trending-chennai/villivakkam-new-park-agathiyar-nagar',
    duration: 'Open Daily',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Park | Fitness | Family',
    venue: 'Agathiyar Nagar Park, Villivakkam, Chennai',
    trendingDetails: `
<p>
Chennai just got a fresh new hangout spot! 🌿🔥 A beautiful <b>new park</b> has opened in <b>Agathiyar Nagar, Villivakkam</b>, offering the perfect space for fitness, relaxation, and family time.
</p>

<p>
Whether you're heading out for a morning workout, an evening stroll, or a fun weekend outing, this park has something for everyone 💚
</p>

<p>
<b>✨ What’s inside:</b>
</p>

<p>
• 🏸 <b>Shuttle Court:</b> Open from 6 AM – 10 AM & 4 PM – 8 PM for badminton lovers.<br>
• 🚶 <b>Walking Space:</b> Ideal for daily walks and light workouts.<br>
• 👨‍👩‍👧‍👦 <b>Kids Play Area:</b> Safe and fun zone for children.<br>
• ⚽ <b>Playground:</b> Great for sports and outdoor activities.
</p>

<p>
This new park is a great addition to the Villivakkam neighborhood, creating a lively and healthy environment for all age groups 🙌
</p>

<p>
<a href="https://www.instagram.com/reel/DXMUH8_lNRk/?igsh=MTI1b2tscnJxeGs5dQ==" target="_blank">▶️ Click here to watch</a>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Villivakkam New Park: New Family-Friendly Park in Chennai',
      desc: 'Villivakkam new park at Agathiyar Nagar features a shuttle court, walking area, kids play zone, and playground—ideal for fitness, relaxation, and family outings.',
      url: 'https://www.superchennai.com/trending-chennai/villivakkam-new-park-agathiyar-nagar',
    },
  },
  {
    id: 102343,
    name: 'Candy-Themed Inflatable Park ‘Lalaland’ Opens in Chennai – A Sweet Escape for Families!',
    slug: 'chennai-theme-park-lalaland',
    para: 'A Candy-Colored Adventure Awaits in Chennai',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Recently Opened',
    TrendingCalendarCategory: 'Lifestyle | Theme Parks | Trending',
    Homeimage: '/images/trendingChennai/candy-themeland.jpeg',
    image: '/images/trendingChennai/candy-themeland.jpeg',
    link: '/trending-chennai/chennai-new-theme-park-lalaland',
    duration: '5:30 PM – 9:00 PM',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Theme Park | Kids | Family | Adventure',
    venue: 'Vandalur–Perungalathur Outer Ring Road, Chennai',
    trendingDetails: `
<p>
Get ready, Chennai! 🍭✨ A magical, candy-colored adventure awaits with the grand opening of <b>Lalaland Inflatable Park</b> in the city.
</p>

<p>
Spread across a massive <b>40,000 sq. ft.</b>, this vibrant theme park brings together fun, excitement, and a touch of nostalgia for both kids and adults 🎠
</p>

<p>
<b>✨ What’s inside:</b>
</p>

<p>
• 🍬 <b>Inflatable Castles:</b> Giant bouncy castles for endless fun.<br>
• 🏃 <b>Obstacle Courses:</b> Challenge yourself with playful setups.<br>
• 🎢 <b>Slides:</b> Thrilling inflatable slides for all ages.<br>
• 🎈 <b>Fun Zones:</b> A fantasy candy-themed world full of colors and excitement.
</p>

<p>
Located along the <b>Vandalur–Perungalathur Outer Ring Road</b>, Lalaland is perfect for evening outings with family and friends 🌆
</p>

<p>
🎟️ <b>Tickets:</b> ₹300 (Kids) / ₹600 (Adults) – Available on BookMyShow
</p>

<p>
Whether you're planning a weekend outing, a kids’ day out, or just want to relive your childhood, Lalaland offers a joyful escape filled with laughter and adventure 💖
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai New Theme Park Lalaland | Candy-Themed Family Spot',
      desc: 'Chennai new theme park Lalaland offers a candy-themed inflatable world with slides, obstacle courses, and fun zones. Perfect for family outings and kids fun.',
      url: 'https://www.superchennai.com/trending-chennai/chennai-new-theme-park-lalaland',
    },
  },
  {
    id: 102344,
    name: '700 New Homes at Walltax Road',
    slug: 'walltax-road-new-homes-chennai',
    para: 'A Major Housing Boost for Chennai’s Urban Living',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Recently Announced',
    TrendingCalendarCategory: 'Infrastructure | Housing | Trending',
    Homeimage: '/images/trendingChennai/700-New-Homes-at-Walltax-Road.jpeg',
    image: '/images/trendingChennai/700-New-Homes-at-Walltax-Road.jpeg',
    link: '/trending-chennai/walltax-road-new-homes-chennai',
    duration: 'Project Phase',
    ageRestriction: 'Not Applicable',
    language: 'Tamil | English',
    genre: 'Infrastructure | Housing | Development',
    venue: 'Walltax Road, Chennai',
    trendingDetails: `
<p>
Chennai is set to witness a major urban development! 🏗️✨ A <b>₹133 crore housing project</b> is bringing <b>700 new homes</b> to <b>Walltax Road</b>.
</p>

<p>
Led by <b>M. K. Stalin</b>, this initiative focuses on improving living standards by offering <b>modern, well-planned housing</b> for residents 🏠
</p>

<p>
<b>✨ Project Highlights:</b>
</p>

<p>
• 🏘️ <b>700 New Homes:</b> Designed for comfortable urban living.<br>
• 🏗️ <b>₹133 Crore Investment:</b> A significant boost to city infrastructure.<br>
• 🌆 <b>Urban Development:</b> Enhances Chennai’s residential landscape.<br>
• 🚧 <b>Improved Infrastructure:</b> Better planning and living conditions.
</p>

<p>
This project marks another step toward strengthening Chennai’s infrastructure and creating a better living environment for its residents 🙌
</p>

<p>
<a href="https://www.instagram.com/reel/DXWAPCWT8_D/?igsh=aTB4a3R5cW1zZzBq" target="_blank">▶️ Click here to watch</a>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: '700 New Homes at Walltax Road | Chennai Housing Project',
      desc: 'A ₹133 crore project brings 700 new homes to Walltax Road, Chennai, offering modern housing, better living standards, and improved urban infrastructure.',
      url: 'https://www.superchennai.com/trending-chennai/walltax-road-new-homes-chennai',
    },
  },
  {
    id: 102345,
    name: 'New Sports Ground in Sowcarpet',
    slug: 'sports-ground-sowcarpet',
    para: 'A Fresh Recreational Space for Chennai Locals',
    TrendingCalendarMonth: 'April 2026',
    TrendingCalendarTime: 'Recently Opened',
    TrendingCalendarCategory: 'Lifestyle | Sports | Community | Trending',
    Homeimage: '/images/trendingChennai/new-sports-ground.jpeg',
    image: '/images/trendingChennai/new-sports-ground.jpeg',
    link: '/trending-chennai/sports-ground-sowcarpet',
    duration: 'Open Daily',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Sports | Fitness | Community',
    venue: 'Anna Pillai Street, Sowcarpet, Chennai',
    trendingDetails: `
<p>
Chennai gets a new spot to play and unwind! 🏟️✨ A <b>newly developed sports ground</b> has been inaugurated at <b>Anna Pillai Street, Sowcarpet</b>.
</p>

<p>
Opened by <b>M. K. Stalin</b>, this vibrant space is designed for both <b>recreation and community activities</b>, making it a great addition to the neighborhood 🙌
</p>

<p>
<b>✨ What to expect:</b>
</p>

<p>
• ⚽ <b>Sports Area:</b> Perfect for games and physical activities.<br>
• 🚶 <b>Open Space:</b> Ideal for relaxation and casual hangouts.<br>
• 👨‍👩‍👧‍👦 <b>Community Hub:</b> A place for locals to gather and connect.<br>
• 💪 <b>Fitness-Friendly:</b> Encourages an active lifestyle.
</p>

<p>
Whether you're looking to play, relax, or socialize, this new sports ground is set to become a go-to destination for Sowcarpet residents 🌆
</p>

<p>
<a href="https://www.instagram.com/reel/DXYiFV8TUFH/?igsh=bWJsNHYyZmZ5MDRp" target="_blank">▶️ Click here to watch</a>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'New Sports Ground Chennai | Sowcarpet Anna Pillai Street',
      desc: 'Discover the new sports ground in Sowcarpet, built for fitness, play, and community gatherings at Anna Pillai Street, offering a lively space in Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/sports-ground-sowcarpet',
    },
  },
  {
    id: 102346,
    name: 'Sunflowers Are Transforming Chennai’s Streets',
    slug: 'sunflower-streets-chennai',
    para: 'A Blooming Transformation Bringing Colour to the City',
    TrendingCalendarMonth: 'May 2026',
    TrendingCalendarTime: 'Trending Now',
    TrendingCalendarCategory: 'Lifestyle | Nature | Community | Trending',
    Homeimage: '/images/trendingChennai/trending-chennai-sunflower.jpeg',
    image: '/images/trendingChennai/trending-chennai-sunflower.jpeg',
    link: '/trending-chennai/sunflower-streets-chennai',
    duration: 'All Day',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Lifestyle | Nature | Community',
    venue: 'Across Chennai',
    trendingDetails: `
<p>
Chennai is slowly turning into a more colourful and lively city with <b>beautiful sunflower gardens</b> blooming across its streets and public spaces 🌻✨
</p>

<p>
From historic landmarks to busy neighbourhood roads, these vibrant floral additions are bringing <b>freshness, warmth, and cheerful energy</b> to everyday life around the city 💛
</p>

<p>
<b>✨ What makes this special:</b>
</p>

<p>
• 🌻 <b>Beautiful Sunflower Displays:</b> Brightening roads and public areas across Chennai.<br>
• 🌆 <b>City Beautification:</b> Adding colour and charm to urban spaces.<br>
• 👨‍👩‍👧‍👦 <b>Community Connection:</b> Helping residents reconnect with the city’s beauty and culture.<br>
• 🌿 <b>Refreshing Atmosphere:</b> Creating greener, more welcoming surroundings for everyone.
</p>

<p>
More than just decoration, this blooming movement is transforming Chennai into a brighter, more joyful, and vibrant place to experience every day ✨
</p>

<p>
<a href="https://www.instagram.com/p/DYME-S1E3TW/?igsh=MWNvaDJsMzZlbzVqZA%3D%3D" target="_blank">▶️ Click here to watch</a>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Sunflower Streets in Chennai | A Blooming City Transformation',
      desc: 'Sunflower gardens are bringing colour, beauty, and freshness to Chennai streets, making public spaces feel brighter, greener, more vibrant, and welcoming.',
      url: 'https://www.superchennai.com/trending-chennai/sunflower-streets-chennai',
    },
  },
  {
    id: 102347,
    name: '1.65 Lakh Olive Ridley Turtles Begin Their Journey to the Sea',
    slug: 'olive-ridley-turtles-conservation-tamil-nadu',
    para: 'A Major Marine Conservation Success Across Tamil Nadu',
    TrendingCalendarMonth: 'May 2026',
    TrendingCalendarTime: 'Recently Achieved',
    TrendingCalendarCategory: 'Environment | Wildlife | Conservation | Trending',
    Homeimage: '/images/trendingChennai/trending-chennai-small-size-turtle.jpeg',
    image: '/images/trendingChennai/trendingchennai-turtle.jpeg',
    link: '/trending-chennai/olive-ridley-turtles-conservation-tamil-nadu',
    duration: 'Seasonal Conservation Initiative',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Environment | Wildlife | Conservation',
    venue: 'Tamil Nadu Coastline',
    trendingDetails: `
<p>
The <b>Tamil Nadu Forest Department</b> successfully released nearly <b>1.65 lakh Olive Ridley turtle hatchlings</b> into the ocean, marking a major achievement in marine conservation efforts 🌿🐢
</p>

<p>
Special hatcheries set up along the coastline carefully protected and nurtured the eggs, helping improve the survival rate of these endangered sea turtles 🌊
</p>

<p>
<b>✨ Highlights of the conservation effort:</b>
</p>

<p>
• 🐢 <b>1.65 Lakh Hatchlings Released:</b> A massive step toward protecting Olive Ridley turtles.<br>
• 🌊 <b>Protected Hatcheries:</b> Eggs were safely monitored and nurtured along the coast.<br>
• 📍 <b>Multiple Coastal Regions:</b> Conservation activities took place across Chennai, Cuddalore, Nagapattinam, and Kanniyakumari.<br>
• 🌿 <b>Wildlife Protection Success:</b> Recognised as one of Tamil Nadu’s most impactful conservation achievements.
</p>

<p>
This inspiring initiative highlights the importance of protecting marine biodiversity and ensuring a safer future for endangered species across Tamil Nadu’s coastline 💙
</p>

<p>
<a href="https://www.instagram.com/p/DYM9ZHMk7lh/?igsh=cXR5YzVmazlpMHlh" target="_blank">▶️ Click here to watch</a>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Olive Ridley Turtles in Tamil Nadu | Conservation Success',
      desc: 'Nearly 1.65 lakh Olive Ridley turtles were safely released into the ocean through a major marine conservation effort across Tamil Nadu coastal districts.',
      url: 'https://www.superchennai.com/trending-chennai/olive-ridley-turtles-conservation-tamil-nadu',
    },
  },
  {
    id: 102348,
    name: 'Cleaner Roads Ahead: Chennai’s Smart Waste Transport Upgrade',
    slug: 'chennai-corporation-smart-waste-transport',
    para: 'A Cleaner and Smarter Waste Management Initiative in North Chennai',
    TrendingCalendarMonth: 'May 2026',
    TrendingCalendarTime: 'Recently Announced',
    TrendingCalendarCategory: 'Civic | Chennai | Sanitation | Infrastructure | Trending',
    Homeimage: '/images/cleanerRoad.jpg',
    image: '/images/cleanerRoad.jpg',
    link: '/trending-chennai/chennai-corporation-smart-waste-transport',
    duration: 'Public Sanitation Initiative',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Civic | Sanitation | Infrastructure',
    venue: 'North Chennai',
    trendingDetails: `
<p>
North Chennai roads could soon become cleaner and more hygienic 👏♻️
</p>

<p>
The <b>Chennai Corporation</b> is set to introduce <b>closed garbage transport containers</b> to prevent waste spillage, bad odour, and leakage on roads during transportation 🚛
</p>

<p>
This new initiative aims to improve sanitation standards, enhance public hygiene, and ensure safer roads, especially in and around <b>Kodungaiyur</b> 🌆
</p>

<p>
<b>✨ Highlights of the initiative:</b>
</p>

<p>
• 🚛 <b>Closed Waste Containers:</b> Helps prevent garbage spillage and leakage during transport.<br>
• ♻️ <b>Improved Hygiene:</b> Reduces foul smell and keeps roads cleaner.<br>
• 📍 <b>Focus on North Chennai:</b> Key implementation planned around Kodungaiyur and nearby regions.<br>
• 🌆 <b>Smarter Civic Infrastructure:</b> A step towards building a cleaner and more sustainable Chennai.
</p>

<p>
This initiative reflects Chennai’s continued efforts to modernise waste management systems and create healthier public spaces for residents 💙
</p>

<p>
<a href="https://www.instagram.com/p/DYeCaHEzSw7/?igsh=NTEyaHM3ZG5zOHAz" target="_blank">▶️ Click here to watch</a>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai Corporation | Smart Waste Transport - Super Chennai',
      desc: 'Chennai Corporation introduces sealed garbage transport containers in North Chennai to reduce waste spillage, foul smell, and improve road cleanliness and hygiene.',
      url: 'https://www.superchennai.com/trending-chennai/chennai-corporation-smart-waste-transport',
    },
  },
  {
    id: 102349,
    name: 'DUBAI CAME TO CHENNAI 😱🌊',
    slug: 'dubai-summer-carnival-chennai',
    para: 'Experience the Viral Dubai Surreal Waterfalls Right Here in Chennai',
    TrendingCalendarMonth: 'May 2026',
    TrendingCalendarTime: 'Happening Now',
    TrendingCalendarCategory: 'Entertainment | Chennai | Weekend Events | Trending',
    Homeimage: '/images/dubaiCame.jpg',
    image: '/images/dubaiCame.jpg',
    link: '/trending-chennai/dubai-summer-carnival-chennai',
    duration: 'Until June 7, 2026',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Entertainment | Carnival | Family Event',
    venue: 'NH Madhuravayol Bypass Road, Chennai',
    trendingDetails: `
<p>
CHENNAI JUST GOT ITS OWN WATERFALL?! 😱🌊
</p>

<p>
Yes, this is real! Forget booking flights for those iconic Dubai vibes — the <b>Dubai Summer Carnival 2026</b> has brought the legendary <b>Dubai Surreal Waterfalls</b> experience straight to Chennai 🌴✨
</p>

<p>
Visitors can now enjoy a unique immersive attraction inspired by Dubai’s viral waterfall experiences, making it one of the most talked-about weekend events in the city 👏
</p>

<p>
<b>✨ Event Highlights:</b>
</p>

<p>
• 🌊 <b>Dubai Surreal Waterfalls:</b> A stunning visual experience inspired by Dubai attractions.<br>
• 🎡 <b>Summer Carnival Vibes:</b> Perfect spot for families, friends, and Instagram-worthy moments.<br>
• 📍 <b>Location:</b> NH Madhuravayol Bypass Road, Chennai.<br>
• 🗓️ <b>Dates:</b> Happening now until June 7, 2026.<br>
• ⏰ <b>Timings:</b> Open daily from 3:00 PM to 10:00 PM.<br>
• 🎟️ <b>Tickets:</b> Available online and at the venue gate.
</p>

<p>
This exciting carnival is quickly becoming one of Chennai’s must-visit attractions for the summer season 🌆🎉
</p>

<p>
<a href="https://maps.app.goo.gl/H9NXp9GqUGY76Bxp7" target="_blank">📍 Click here for location</a>
</p>

<p>
<a href="https://www.instagram.com/reels/DYe2hvQzYtN/" target="_blank">▶️ Click here to watch</a>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Dubai Summer Carnival Chennai | Weekend Event - Super Chennai',
      desc: 'Looking for things to do in Chennai this weekend? Dubai Summer Carnival 2026 brings the Surreal Waterfalls experience to NH Madhuravayol. Book now — ends June 7!.',
      url: 'https://www.superchennai.com/trending-chennai/dubai-summer-carnival-chennai',
    },
  },
  {
    id: 102350,
    name: 'PM MODI TO INAUGURATE NEW CHENNAI METRO STRETCH 🚇',
    slug: 'pm-modi-chennai-metro-phase-2-inauguration',
    para: 'New 14.6 km Metro Corridor Between Vadapalani and Poonamallee Expected to Open in July',
    TrendingCalendarMonth: 'July 2026',
    TrendingCalendarTime: 'Expected Soon',
    TrendingCalendarCategory: 'Transport | Chennai | Infrastructure | Trending',
    Homeimage: '/images/chennaiMetroJulyPotrt.jpeg',
    image: '/images/chennaiMetroJuly.jpeg',
    link: '/trending-chennai/pm-modi-chennai-metro-phase-2-inauguration',
    duration: 'Expected in Mid-July 2026',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Infrastructure | Metro | Public Transport',
    venue: 'Vadapalani – Poonamallee Bypass, Chennai',
    trendingDetails: `
<p>
🚇 Exciting updates for Chennai commuters!
</p>

<p>
Prime Minister <b>Narendra Modi</b> is expected to visit Chennai in mid-July to inaugurate the new <b>14.6 km metro corridor</b> connecting <b>Vadapalani</b> and <b>Poonamallee Bypass</b>, developed as part of <b>Chennai Metro Phase 2 (Corridor 4)</b>.
</p>

<p>
The biggest advantage? Travel time between Poonamallee and Vadapalani is expected to come down significantly—from nearly <b>90 minutes to just 30 minutes</b>.
</p>

<p>
The new stretch will also seamlessly connect with the existing <b>Green Line</b> at Vadapalani, making travel across the city faster, smoother, and more convenient.
</p>

<p>
A major boost for Chennai’s public transport network and daily commuters alike!
</p>

<p>
<a href="https://www.instagram.com/p/DZ4RbCLvY9g/?igsh=MWVibHJ1ejFwN2lvaQ==" target="_blank">▶️ Click here to view post</a>
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'PM Modi Expected to Inaugurate New Chennai Metro Stretch in July | Super Chennai',
      desc: 'PM Narendra Modi is expected to inaugurate the new 14.6 km Chennai Metro Phase 2 corridor connecting Vadapalani and Poonamallee Bypass in July 2026, reducing travel time from 90 to 30 minutes.',
      url: 'https://www.superchennai.com/trending-chennai/pm-modi-chennai-metro-phase-2-inauguration',
    },
  },
  {
    id: 102351,
    name: 'KANCHIPURAM GETS A NEW 803-ACRE SIPCOT INDUSTRIAL PARK ',
    slug: 'kanchipuram-803-acre-sipcot-industrial-park',
    para: 'Tamil Nadu Approves 803-Acre SIPCOT Industrial Park to Boost Manufacturing and Jobs',
    TrendingCalendarMonth: 'July 2026',
    TrendingCalendarTime: 'Announced',
    TrendingCalendarCategory: 'Infrastructure | Kanchipuram | Industry | Trending',
    Homeimage: '/images/kanchipuramSIPCOT.png',
    image: '/images/kanchipuramSIPCOT.png',
    link: '/trending-chennai/kanchipuram-803-acre-sipcot-industrial-park',
    duration: 'Recently Announced',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Infrastructure | Industry | Manufacturing',
    venue: 'Kanchipuram, Tamil Nadu',
    trendingDetails: `
<p>
🏭 Big industrial development for Tamil Nadu!
</p>

<p>
The Tamil Nadu government has approved a new <b>803-acre SIPCOT Industrial Park</b> in <b>Kanchipuram</b>, marking a major step towards expanding the state's industrial and manufacturing ecosystem.
</p>

<p>
The upcoming industrial park is expected to attract <b>large-scale investments</b>, support new manufacturing units, and create <b>thousands of employment opportunities</b> across multiple sectors.
</p>

<p>
The project will further strengthen <b>Kanchipuram's position as one of Tamil Nadu's leading industrial hubs</b>, while contributing to long-term economic growth and regional development.
</p>

<p>
A significant milestone in Tamil Nadu's vision for stronger industrial infrastructure and investment-driven growth. 📈✨
</p>
`,
    TrendingLink: 'https://www.instagram.com/reels/DbAhGHrDGal/',
    YoutubeLink: '',
    meta: {
      title: 'Kanchipuram 803-Acre SIPCOT Industrial Park | Super Chennai',
      desc: 'Tamil Nadu approves a new 803-acre SIPCOT Industrial Park in Kanchipuram to boost industrial investment, manufacturing, and create thousands of jobs.',
      url: 'https://www.superchennai.com/trending-chennai/kanchipuram-803-acre-sipcot-industrial-park',
    },
  },
  {
    id: 102352,
    name: 'PINKATHON RETURNS TO CHENNAI AFTER 7 YEARS AT ISLAND GROUNDS',
    slug: 'pinkathon-returns-to-chennai-after-7-years',
    para: "Pinkathon returns to Chennai on August 1 & 2 at Island Grounds, celebrating women's fitness, health, and empowerment.",
    TrendingCalendarMonth: 'August 2026',
    TrendingCalendarTime: 'August 1 & 2',
    TrendingCalendarCategory: 'Sports | Fitness | Women | Trending',
    Homeimage: '/images/PINKATHON.png',
    image: '/images/PINKATHON.png',
    link: '/trending-chennai/pinkathon-returns-to-chennai-after-7-years',
    duration: '2 Days',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: "Marathon | Fitness | Women's Empowerment",
    venue: 'Island Grounds, Chennai',
    trendingDetails: `
<p>
🏃‍♀️💗 Pinkathon is back in Chennai after a seven-year break!
</p>

<p>
One of India's most celebrated women's running events will be held on <b>August 1 & 2</b> at <b>Island Grounds, Chennai</b>, bringing together thousands of participants for an inspiring celebration of fitness and wellness.
</p>

<p>
The event features multiple race categories ranging from <b>3 km to 100 km</b>, making it accessible for women of all ages and fitness levels—from beginners taking their first steps to experienced marathon runners.
</p>

<p>
More than just a marathon, <b>Pinkathon promotes health, resilience, confidence, and women's empowerment</b>, encouraging participants to embrace an active lifestyle while being part of a strong and supportive community.
</p>

<p>
Get ready for an energetic weekend filled with determination, inspiration, and the spirit of togetherness at one of Chennai's most anticipated fitness events. 🌸✨
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Pinkathon Returns to Chennai After 7 Years | Island Grounds',
      desc: "Pinkathon returns to Chennai after seven years at Island Grounds on August 1 & 2 with 3 km to 100 km races celebrating fitness, health, and women's empowerment.",
      url: 'https://www.superchennai.com/trending-chennai/pinkathon-returns-to-chennai-after-7-years',
    },
  },
  {
    id: 102353,
    name: "CHENNAI'S VICTORY WAR MEMORIAL SET FOR A DEFENCE-THEMED TRANSFORMATION",
    slug: 'military-displays-chennai-victory-war-memorial',
    para: "Chennai's Victory War Memorial will soon feature a T-55 battle tank, naval ship replicas, and defence exhibits, celebrating the legacy of India's armed forces.",
    TrendingCalendarMonth: 'August 2026',
    TrendingCalendarTime: 'Coming Soon',
    TrendingCalendarCategory: 'Heritage | Defence | Chennai | Trending',
    Homeimage: '/images/VICTORY-WAR-MEMORIAL-main.jpeg',
    image: '/images/VICTORY-WAR-MEMORIAL-inner.jpeg',
    link: '/trending-chennai/military-displays-chennai-victory-war-memorial',
    duration: 'Permanent Installation',
    ageRestriction: 'Open for All',
    language: 'Tamil | English',
    genre: 'Heritage | Military | Public Exhibition',
    venue: 'Victory War Memorial, Chennai',
    trendingDetails: `
<p>
🇮🇳 Chennai's iconic <b>Victory War Memorial</b> is set to receive a remarkable defence-themed transformation, offering visitors a deeper connection to India's military history and heritage.
</p>

<p>
As part of the enhancement, the memorial will soon showcase a <b>T-55 battle tank</b>, <b>replicas of naval warships</b>, and several other defence exhibits that honour the courage, sacrifice, and service of the nation's armed forces.
</p>

<p>
The initiative is being carried out with the support of the <b>Indian Army</b>, the <b>Government of Tamil Nadu</b>, and the <b>Greater Chennai Corporation</b>. The project aims not only to enrich the landmark visually but also to preserve and promote awareness of India's military legacy for future generations.
</p>

<p>
Once completed, the upgraded memorial will serve as more than just a historic monument—it will become a meaningful public space where history, patriotism, and inspiration come together for visitors of all ages. 🇮🇳✨
</p>
`,
    TrendingLink: 'https://www.instagram.com/p/DbQbJvCTEmq/?igsh=aTk2NTludnBqMnRz',
    YoutubeLink: '',
    meta: {
      title: "New Military Displays at Chennai's Victory War Memorial",
      desc: "Chennai's Victory War Memorial gets a T-55 battle tank, naval ship replicas, and defence exhibits with support from the Indian Army, Tamil Nadu Government, and Greater Chennai Corporation.",
      url: 'https://www.superchennai.com/trending-chennai/military-displays-chennai-victory-war-memorial',
    },
  },
  {
    id: 1023524,
    name: 'UNIVERSITY OF WESTERN AUSTRALIA TO OPEN FIRST INDIA CAMPUS IN VELACHERY',
    slug: 'uwa-first-india-campus-velachery-chennai',
    para: 'The University of Western Australia will establish its first India campus in Velachery, Chennai, creating over 200 jobs through a Rs 125 crore investment.',
    TrendingCalendarMonth: 'Late 2026',
    TrendingCalendarTime: 'Coming Soon',
    TrendingCalendarCategory: 'Education | International | Chennai | Trending',
    Homeimage: '/images/UWA-VELACHERY-main.jpeg',
    image: '/images/UWA-VELACHERY-inner.jpeg',
    link: '/trending-chennai/uwa-first-india-campus-velachery-chennai',
    duration: 'Permanent Campus',
    ageRestriction: 'Open for All',
    language: 'English',
    genre: 'Education | International University | Higher Education',
    venue: 'One National Park, Velachery, Chennai',
    trendingDetails: `
<p>
🎓 The <b>University of Western Australia (UWA)</b> is set to establish its <b>first campus in India</b> at <b>One National Park, Velachery, Chennai</b>, marking a major milestone in international higher education for Tamil Nadu.
</p>

<p>
Spread across <b>50,000 sq. ft.</b>, the new campus represents an investment of <b>Rs 125 crore</b> and is expected to create <b>more than 200 employment opportunities</b>, further strengthening Chennai's position as a growing education and innovation hub.
</p>

<p>
The project was formalized through the signing of a <b>Memorandum of Understanding (MoU)</b>, with the event taking place in the presence of <b>Chief Minister M.K. Stalin</b>. The campus is expected to begin academic operations in <b>late 2026</b>.
</p>

<p>
With the arrival of UWA, students in India will gain access to internationally recognised education while reinforcing Chennai's reputation as a preferred destination for global institutions. 🌏📚
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'UWA to Open First India Campus in Velachery | Super Chennai',
      desc: "University of Western Australia to open Tamil Nadu's first international university campus in Velachery, Chennai, creating 200+ jobs with a Rs 125 crore investment.",
      url: 'https://www.superchennai.com/trending-chennai/uwa-first-india-campus-velachery-chennai',
    },
  },
  {
    id: 102355,
    name: "A DREAM BUILT ON DETERMINATION – ASWIN'S REMARKABLE FOOTBALL JOURNEY",
    slug: 'aswin-kathirvel-chennai-footballer-minerva-academy',
    para: "Chennai's 11-year-old Aswin Kathirvel Narayanan overcame personal loss to help Minerva Academy win the prestigious Gothia Cup and Helsinki Cup 2026, inspiring young footballers across India.",
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: 'Achievement',
    TrendingCalendarCategory: 'Sports | Football | Chennai | Trending',
    Homeimage: '/images/Ashwin-foodball.jpeg',
    image: '/images/Ashwin-foodball.jpeg',
    link: '/trending-chennai/aswin-kathirvel-chennai-footballer-minerva-academy',
    duration: 'Achievement',
    ageRestriction: 'Open for All',
    language: 'English',
    genre: 'Sports | Football | Youth Achievement',
    venue: 'Chennai / Europe',
    trendingDetails: `
<p>
⚽ At just <b>11 years old</b>, <b>Aswin Kathirvel Narayanan</b> from Chennai has become an inspiration through his extraordinary journey of resilience, determination, and sporting excellence.
</p>

<p>
Following the heartbreaking loss of his mother, Aswin made the courageous decision to return to <b>Minerva Academy</b> and continue pursuing the dream she always believed in. Despite the emotional challenges, he remained focused on football with the constant support of his father and his first coach.
</p>

<p>
His dedication and years of hard work paid off as he played a key role in helping <b>Minerva Academy</b> secure victories in both the prestigious <b>Helsinki Cup</b> and the <b>Gothia Cup 2026</b> in Europe—two of the world's most celebrated youth football tournaments.
</p>

<p>
Today, those championship trophies represent much more than sporting success. They stand as a heartfelt tribute to his mother's unwavering belief and the inspiring journey of a young footballer who never gave up on his dream. ❤️⚽🏆
</p>
`,
    TrendingLink: 'https://www.instagram.com/p/DbYOqKDzL9w/?igsh=bm5ocG53aDZzb2g0',
    YoutubeLink: '',
    meta: {
      title: "Chennai's Aswin Shines in Minerva's Gothia & Helsinki Cup Wins",
      desc: "Chennai's 11-year-old Aswin Kathirvel Narayanan overcame personal loss to help Minerva Academy lift the Gothia Cup and Helsinki Cup 2026, making the city proud.",
      url: 'https://www.superchennai.com/trending-chennai/aswin-kathirvel-chennai-footballer-minerva-academy',
    },
  },
  {
    id: 102358,
    name: 'XB MALL VELACHERY – MULTIPLEX, BOWLING & MORE OPENING SOON',
    slug: 'xb-mall-velachery-madipakkam-road',
    para: 'XB Mall is coming up on Velachery–Madipakkam Road near Padmavathi Nagar, bringing shopping, dining, a multiplex, bowling, VR gaming and entertainment options to South Chennai.',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: 'City Update',
    TrendingCalendarCategory: 'Shopping | Entertainment | Velachery',
    Homeimage: '/images/XB Mall.jpg',
    image: '/images/XB Mall Inner.jpg',
    link: '/trending-chennai/xb-mall-velachery-madipakkam-road',
    duration: 'City Update',
    ageRestriction: 'Open for All',
    language: 'English',
    genre: 'Shopping | Entertainment | Lifestyle',
    venue: 'Velachery–Madipakkam Road, Chennai',
    trendingDetails: `
<p>
🏬 A new <b>shopping and entertainment destination</b> is taking shape along Velachery–Madipakkam Road in South Chennai.
</p>

<p>
The upcoming <b>XB Mall</b>, located near <b>Padmavathi Nagar</b>, is nearing completion and is expected to welcome visitors in the coming months.
</p>

<p>
The mall is expected to bring together a mix of <b>retail stores, a multiplex, restaurants, food court and entertainment zones</b>, adding more lifestyle options for people in Velachery, Madipakkam, Pallikaranai and surrounding neighbourhoods.
</p>

<p>
Proposed entertainment options include a cinema with <b>4K laser projection and Dolby Atmos</b>, along with gaming activities such as <b>VR gaming and bowling</b>.
</p>

<p>
Visitors can also expect <b>Indian and international brands</b>, multiple dining options and basement parking facilities designed to support the growing number of visitors.
</p>

<p>
As the project moves towards completion, <b>XB Mall could add another major commercial destination to South Chennai</b> while also creating employment opportunities across retail, hospitality, security and other services. 🛍️🎬🎳
</p>
`,
    TrendingLink: 'https://www.livechennai.com/detailnews.asp?catid=5&newsid=83456',
    YoutubeLink: '',
    meta: {
      title: 'XB Mall Velachery: Multiplex, Bowling & More Opening Soon',
      desc: 'XB Mall Velachery opens soon on Velachery–Madipakkam Road near Padmavathi Nagar with a multiplex, bowling, VR gaming, food court, brands and basement parking.',
      url: 'https://www.superchennai.com/trending-chennai/xb-mall-velachery-madipakkam-road',
    },
  },
  {
    id: 102357,
    name: 'FAKE SANGEET CHENNAI 2.0 AT PHOENIX MARKETCITY',
    slug: 'fake-sangeet-chennai-phoenix-marketcity',
    para: 'Fake Sangeet Chennai 2.0 brings Bollywood and Kollywood music, live dhol performances and wedding-style celebrations to Phoenix Marketcity on October 16, 2026.',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: 'Events',
    TrendingCalendarCategory: 'Events | Music | Dance | Chennai',
    Homeimage: '/images/Fake Sangeeth - Inner.jpg',
    image: '/images/Fake Sangeeth - Home.jpg',
    link: '/trending-chennai/fake-sangeet-chennai-phoenix-marketcity',
    duration: 'Events',
    ageRestriction: 'Open for All',
    language: 'English',
    genre: 'Music | Dance | Party',
    venue: 'Phoenix Marketcity, Chennai',
    trendingDetails: `
<p>
💃🕺 <b>Fake Sangeet 2.0</b> is bringing all the fun and energy of a wedding celebration to Chennai — without the actual wedding!
</p>

<p>
The event is set to take over <b>Phoenix Marketcity, Chennai</b>, on <b>October 16, 2026</b>, with a night packed with music, dance and full-on sangeet-style celebrations.
</p>

<p>
The party runs from <b>7:00 PM to 2:00 AM</b> and features energetic <b>Bollywood and Kollywood beats</b>, DJ sets by <b>DJ AEIN, KJAY and CHIRAX</b>, live dhol performances and a packed dance floor.
</p>

<p>
Guests are expected to come dressed in <b>traditional wear</b>, making it feel just like a real wedding sangeet — except there is no wedding involved! 😎
</p>

<p>
🎟️ <b>Tickets start from ₹699.</b> Entry is invite-only, with passes available by commenting <b>"Sangeet"</b> on the organiser's social media posts.
</p>

<p>
📅 <b>October 16, 2026</b><br>
⏰ <b>7:00 PM – 2:00 AM</b><br>
📍 <b>Phoenix Marketcity, Chennai</b>
</p>
`,
    TrendingLink: 'https://www.instagram.com/reel/DeCJ8Ozv4V9/',
    YoutubeLink: '',
    meta: {
      title: 'Fake Sangeet Chennai 2.0 at Phoenix Marketcity on Oct 16',
      desc: 'Fake Sangeet Chennai 2.0 hits Phoenix Marketcity on Oct 16, 2026, 7 PM–2 AM. Bollywood and Kollywood DJ sets, live dhol, ethnic wear only. Passes from ₹699.',
      url: 'https://www.superchennai.com/trending-chennai/fake-sangeet-chennai-phoenix-marketcity',
    },
  },
  {
    id: 102356,
    name: 'LULU HYPERMARKET CHENNAI AT SHENOY NAGAR & CENTRAL METRO',
    slug: 'lulu-hypermarket-chennai-shenoy-nagar-central-metro',
    para: 'Chennai is getting new LuLu shopping outlets at key Metro stations, with a LuLu Hypermarket at Shenoy Nagar and a LuLu Daily store at Chennai Central opening from October 12, 2026.',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: 'City Update',
    TrendingCalendarCategory: 'Shopping | Retail | Metro',
    Homeimage: '/images/Lulu Market Home.jpg',
    image: '/images/Lulu Market Inner.jpg',
    link: '/trending-chennai/lulu-hypermarket-chennai-shenoy-nagar-central-metro',
    duration: 'City Update',
    ageRestriction: 'Open for All',
    language: 'English',
    genre: 'Shopping | Retail | Metro',
    venue: 'Shenoy Nagar | Chennai Central',
    trendingDetails: `
<p>
🛍️ Chennai is all set to get new <b>LuLu shopping outlets</b> at key Metro stations, making everyday shopping more convenient for commuters.
</p>

<p>
From <b>October 12, 2026</b>, LuLu outlets will open at <b>Shenoy Nagar</b> and <b>Chennai Central Metro</b> stations. Shenoy Nagar will feature a massive <b>1.12 lakh sq. ft. LuLu Hypermarket</b>, along with LuLu Fashion Store, LuLu Connect for electronics, a food court and parking facilities.
</p>

<p>
At <b>Chennai Central Metro</b>, a <b>40,000 sq. ft. LuLu Daily</b> store will operate at the concourse level, focusing on quick grocery purchases and everyday shopping needs.
</p>

<p>
And there is more — a <b>LuLu Daily</b> outlet is also planned at <b>Wimco Nagar Metro station</b> in the coming months.
</p>

<p>
With LuLu stores becoming part of Chennai's Metro network, daily commuting is getting a little more convenient — <b>shop, commute and get things done, all in one stop.</b> 🛍️🚇
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'LuLu Hypermarket Chennai at Shenoy Nagar & Central Metro',
      desc: 'LuLu Hypermarket Chennai opens Oct 12, 2026 at Shenoy Nagar and Chennai Central Metro with a hypermarket, LuLu Daily, fashion, electronics and a food court.',
      url: 'https://www.superchennai.com/trending-chennai/lulu-hypermarket-chennai-shenoy-nagar-central-metro',
    },
  },
  {
    id: 102357,
    name: 'CHENNAI METRO PHASE 2: POONAMALLEE–VADAPALANI LINE OPENS TO THE PUBLIC',
    slug: 'chennai-metro-phase-2-poonamallee-vadapalani-line-opens',
    para: 'The Chennai Metro Poonamallee–Vadapalani line opened to the public on October 11, 2026, improving connectivity between Poonamallee, Porur and Vadapalani as part of Chennai Metro Phase 2.',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: 'City Update',
    TrendingCalendarCategory: 'Chennai Metro | Transport | Infrastructure',
    Homeimage: '/images/porur-metro-home.jpeg',
    image: '/images/innwer-porur-metro.jpeg',
    link: '/trending-chennai/chennai-metro-phase-2-poonamallee-vadapalani-line-opens',
    duration: 'City Update',
    ageRestriction: 'Open for All',
    language: 'English',
    genre: 'Chennai Metro | Transport | Infrastructure',
    venue: 'Poonamallee | Porur | Vadapalani',
    trendingDetails: `
<p>
🚇 The <b>Chennai Metro Poonamallee–Vadapalani line</b> officially opened for public service on <b>October 11, 2026</b>, following its launch by Prime Minister Narendra Modi and Tamil Nadu Chief Minister C. Joseph Vijay.
</p>

<p>
The initial <b>15-km stretch</b> marks an important milestone in Chennai Metro Phase 2, improving connectivity between <b>Poonamallee, Porur and Vadapalani</b>. The inauguration journey covered the Poonamallee to Porur Bypass section.
</p>

<p>
Initially, <b>15 trains</b> will operate between <b>7 AM and 9 PM</b>. Commuters can expect a train every <b>10 minutes during peak hours</b> and every <b>15 minutes during non-peak hours</b>.
</p>

<p>
Service hours will be extended and train frequency improved after construction work at the six remaining stations between <b>Porur Junction and Vadapalani</b> is completed.
</p>

<p>
With this new stretch opening to passengers, Chennai takes another step towards improving daily commutes and expanding public transport connectivity across the city. 🚇
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai Metro Phase 2: Poonamallee–Vadapalani Line Opens Now',
      desc: 'Chennai Metro Phase 2 opens Poonamallee–Vadapalani, inaugurated by PM Modi and the TN CM, with 10-minute peak-hour trains for faster, smoother city commutes',
      url: 'https://www.superchennai.com/trending-chennai/chennai-metro-phase-2-poonamallee-vadapalani-line-open',
    },
  },
  {
    id: 102358,
    name: 'SPR CITY 48-FOOT GOLU, PERAMBUR | NAVARATRI 2026 CHENNAI',
    slug: 'spr-city-48-foot-golu-perambur-navaratri-2026',
    para: 'Trending in Chennai: SPR City’s 48-foot Golu with 4,500+ dolls at Binny Mills Ground, Perambur. October 11–20, 10 AM–10 PM, free entry. World record attempt.',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Navaratri | Culture | Chennai Events',
    Homeimage: '/images/spr-city-golu-home.jpeg',
    image: '/images/spr-city-golu-inner.jpeg',
    link: '/trending-chennai/spr-city-48-foot-golu-perambur-navaratri-2026',
    language: 'English',
    genre: 'Navaratri | Culture | Chennai Events',
    venue: 'SPR City | Binny Mills Ground | Perambur | Chennai',
    trendingDetails: `
<p>
  Chennai is witnessing a grand Navaratri celebration at <b>SPR City, Perambur</b>, where a towering Golu display featuring more than <b>4,500 traditional dolls</b> is drawing attention. Standing approximately <b>47.8 to 48.1 feet tall</b>, the installation is part of an attempt to set a record for the tallest Golu, making it a notable attraction
  <a
    href="/golu-in-chennai-every-doll-tells-a-story"
    style="color: #ff009d; text-decoration: underline; font-weight: 600; cursor: pointer;"
  >
    during Navaratri 2026
  </a>.
</p>

<p>
Inspired by the height of SPR City's residential tower, the massive arrangement brings the traditional Golu display to an extraordinary scale. The installation combines the cultural significance of Navaratri with an elaborate presentation of Bommais, offering visitors a chance to experience this familiar festival tradition in a new way.
</p>

<p>
The <b>SPR City Navaratri Utsavam 2026</b> is scheduled from <b>October 11 to October 20</b> at <b>Binny Mills Ground, Perambur, Chennai</b>. Visitors can view the display between <b>10 AM and 10 PM</b>, with <b>free entry</b>. The event also features daily poojas, cultural programmes and festive music, adding to the celebrations.
</p>

<p>
The towering Golu is associated with a world record attempt involving the <b>World Book of Records, London</b>. With thousands of dolls arranged in one installation, the display showcases the effort involved in bringing a traditional Navaratri celebration to a large public space.
</p>

<p>
For those looking for Navaratri events in Chennai, the SPR City Golu is an opportunity to experience the festival beyond individual homes. Whether visiting with family or friends, the display brings together traditional Bommais, festive activities and the spirit of Navaratri in Perambur.
</p>

<p>
<b>Event Details</b>
</p>

<p>
<b>Event:</b> SPR City Navaratri Utsavam 2026<br/>
<b>Highlight:</b> Approximately 47.8–48.1-foot-tall Golu with 4,500+ dolls<br/>
<b>Dates:</b> October 11–20, 2026<br/>
<b>Timings:</b> 10 AM–10 PM<br/>
<b>Venue:</b> SPR City, Binny Mills Ground, Perambur, Chennai<br/>
<b>Entry:</b> Free
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'SPR City 48-Foot Golu, Perambur | Navaratri 2026 Chennai',
      desc: 'Trending in Chennai: SPR City’s 48-foot Golu with 4,500+ dolls at Binny Mills Ground, Perambur. October 11–20, 10 AM–10 PM, free entry. World record attempt.',
      url: 'https://www.superchennai.com/trending-chennai/spr-city-48-foot-golu-perambur-navaratri-2026',
    },
  },
  {
    id: 102366,
    name: 'CM C. Joseph Vijay Launches Rainwater Harvesting Awareness Campaign',
    slug: 'rainwater-harvesting-thuli-campaign-tamil-nadu',
    para: 'Tamil Nadu CM Vijay launched the "Thuli" rainwater harvesting campaign on October 21, 2026.',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Government | Environment | Chennai Updates',
    Homeimage: '/images/Thuli.jpg',
    image: '/images/Thuli2.jpg',
    link: '/trending-chennai/rainwater-harvesting-thuli-campaign-tamil-nadu',
    genre: 'Government | Environment | Chennai Updates',
    venue: 'TWAD Board headquarters, Chepauk and Marina Beach, Chennai',
    trendingDetails: `
<p>
  On October 21, 2026, Tamil Nadu's Chief Minister, C. Joseph Vijay, launched a statewide campaign to promote rainwater harvesting in Chennai. The mascot named "Thuli" and the logo were introduced to spread awareness about conserving water and prepare for the state's Northeast monsoon.
</p>

<p><b>Key Details of the Campaign</b></p>

<p><b>Date of the Event:</b> October 21, 2026.</p>

<p><b>Location:</b> Tamil Nadu Water Supply and Drainage (TWAD) Board headquarters in Chepauk and Chennai's Marina Beach.</p>

<p><b>Department that Organized the Event:</b> Municipal Administration and Water Supply (MAWS).</p>

<p><b>About the Mascot:</b> 'Thuli' is a blue water character carrying a house to help people understand the significance of rainwater harvesting structures in their homes.</p>


`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Rainwater Harvesting Drive in TN: Meet Thuli, the New Mascot',
      desc: 'Check your home rainwater harvesting setup before the monsoon. Metrowater audits start Oct 22, after CM Vijay launched the statewide Thuli campaign in Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/rainwater-harvesting-thuli-campaign-tamil-nadu',
    },
  },
  {
    id: 102365,
    name: "India's First Dugout Net Play Arena Opens at Marina Mall, Chennai",
    slug: 'dugout-marina-mall-net-play-arena-omr',
    para: 'Dugout Net Play has opened at The Marina Mall on OMR, Chennai, bringing a new sports and entertainment experience to the city.',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Sports | Entertainment | Chennai Updates',
    Homeimage: '/images/DUGOUT.jpg',
    image: '/images/DUGOUT2.jpg',
    link: '/trending-chennai/dugout-marina-mall-net-play-arena-omr',
    genre: 'Sports | Entertainment | Chennai Updates',
    venue: 'Fifth Floor, The Marina Mall, Old Mahabalipuram Road (OMR), Chennai',
    trendingDetails: `
<p>
  Chennai has a new destination for sports and entertainment! Dugout Net Play has opened at The Marina Mall on Old Mahabalipuram Road (OMR), Chennai, bringing a new net-based playing experience to the city.
</p>

<p>
  It is being promoted as India's first Dugout Net Play arena, adding another recreational attraction for visitors to Marina Mall.
</p>

<p>
  Visitors can try this new sporting activity while enjoying their time at Marina Mall.
</p>

<p>
  <b>Location:</b> Fifth Floor, The Marina Mall, Old Mahabalipuram Road (OMR), Chennai<br/>
  <b>Timings:</b> 9:30 AM to 11:00 PM daily.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Dugout Marina Mall Adds New Net Play Arena on 5th Floor, OMR',
      desc: 'Heading to Marina Mall, OMR? Dugout Marina Mall now has a Net Play arena, billed as India’s first, on the 5th floor. Open every day from 9:30 AM to 11:00 PM.',
      url: 'https://www.superchennai.com/trending-chennai/dugout-marina-mall-net-play-arena-omr',
    },
  },
  {
    id: 102364,
    name: 'CapitaLand Data Centre Chennai 01 Inaugurated in Ambattur',
    slug: 'capitaland-data-centre-chennai-01-ambattur',
    para: 'Chennai has taken another step in strengthening its digital infrastructure with the inauguration of CapitaLand Data Centre Chennai 01 in Ambattur. ',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Technology | Business | Chennai Updates',
    Homeimage: '/images/Datacentre.jpg',
    image: '/images/Datacentre2.jpg',
    link: '/trending-chennai/capitaland-data-centre-chennai-01-ambattur',
    genre: 'Technology | Business | Chennai Updates',
    venue: 'SIDCO Industrial Estate, Ambattur, Chennai',
    trendingDetails: `
<p>
  Chennai has taken another step in strengthening its digital infrastructure with the inauguration of CapitaLand Data Centre Chennai 01 in Ambattur. Tamil Nadu Chief Minister C. Joseph Vijay and Singapore Deputy Prime Minister Gan Kim Yong jointly inaugurated the facility at the SIDCO Industrial Estate.
</p>

<p>
  The new Chennai data centre has an initial IT capacity of 34 MW and is designed to support cloud computing, artificial intelligence (AI) and other high-performance computing requirements.
</p>

<h3>Why This Data Centre Matters for Chennai</h3>

<p>
  The new facility adds to Chennai's growing technology infrastructure and reflects the increasing demand for data storage, cloud services and AI computing. Its location in Ambattur also highlights the evolving role of Chennai's industrial areas in supporting modern digital businesses.
</p>

<p>
  The project marks a new development in CapitaLand India Trust's presence in Tamil Nadu and highlights the growing business connections between Singapore and the state.
</p>

<p>
  As demand for digital services continues to grow, the new data centre adds another important development to Chennai's expanding technology landscape.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'CapitaLand Data Centre Chennai 01 Ambattur: ₹1,940 Cr, 34 MW',
      desc: 'Inaugurated on 15 Oct 2026 at SIDCO, Ambattur, CapitaLand Data Centre Chennai 01 brings 34 MW of IT capacity in 13 data halls, ready for tenants by end-2026.',
      url: 'https://www.superchennai.com/trending-chennai/capitaland-data-centre-chennai-01-ambattur',
    },
  },
  {
    id: 102363,
    name: 'Chennai–Arakkonam AC Local Train Service Begins October 23',
    slug: 'chennai-to-arakkonam-ac-local-train',
    para: "Chennai's suburban railway network is set to introduce an air-conditioned local train service ",
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Railways | Public Transport | Chennai Updates',
    Homeimage: '/images/Southern railway.jpg',
    image: '/images/Southernrailway2.jpg',
    link: '/trending-chennai/chennai-to-arakkonam-ac-local-train',
    duration: 'City Update',
    ageRestriction: 'Open for All',
    language: 'English',
    genre: 'Railways | Public Transport | Chennai Updates',
    venue: 'Chennai MGR Central to Arakkonam Junction',
    trendingDetails: `
<p>
  Chennai's suburban railway network is set to introduce an air-conditioned local train service connecting Chennai MGR Central and Arakkonam Junction from October 23, 2026. The new 12-coach AC EMU train will operate on a trial basis until December 24, 2026, offering commuters an additional travel option along this route.
</p>

<h3>Chennai AC Local Train: Route, Schedule and Services</h3>

<ul>
  <li><b>Commencement Date:</b> October 23, 2026</li>
  <li><b>Trial Period:</b> October 23 to December 24, 2026</li>
  <li><b>Days of Operation:</b> Monday to Friday, excluding Saturdays and Sundays</li>
  <li><b>Train Type:</b> 12-coach air-conditioned Electric Multiple Unit (EMU)</li>
  <li><b>Route and Stations:</b> Chennai MGR Central to Arakkonam Junction, via Basin Bridge, Perambur, Villivakkam, Ambattur, Avadi, Thiruninravur, Tiruvallur, Kadambattur and Tiruvalangadu</li>
  <li><b>Operating Hours:</b> Reported service hours across the relevant railway sections range from approximately 6:30 AM to 10:25 PM. Passengers should check the official timetable for the departure and arrival times of individual services.</li>
</ul>

<h3>What to Know Before Travelling on the Chennai–Arakkonam AC Local Train</h3>

<p>
  The Chennai to Arakkonam AC local train service will offer an air-conditioned travel option for commuters travelling through key suburban stations, including Perambur, Ambattur, Avadi and Tiruvallur. The weekday trial service is scheduled to begin on October 23, 2026, and continue until December 24, 2026.
</p>

<p>
  Commuters are advised to refer to the latest Southern Railway announcements for confirmed schedules and updates about the new service.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Chennai to Arakkonam Now Has AC Local Train: 12-Coach AC EMU',
      desc: 'The first suburban AC train on Chennai’s west side runs from MGR Central to Arakkonam as a 12-coach AC EMU. It is the second AC suburban train from Chennai.',
      url: 'https://www.superchennai.com/trending-chennai/chennai-to-arakkonam-ac-local-train',
    },
  },
  {
    id: 102362,
    name: 'Vettri Payanam Thittam 2026: Tamil Nadu Free Bus Travel Scheme',
    slug: 'vetri-payanam-thittam-free-bus-women',
    para: 'The Tamil Nadu Government launched the expanded Vettri Payanam Thittam on October 2, 2026,',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Tamil Nadu | Public Transport | Government Scheme',
    Homeimage: '/images/Vetripayanam.jpg',
    image: '/images/Vetripayanam 2.jpg',
    link: '/trending-chennai/vetri-payanam-thittam-free-bus-women',
    genre: 'Tamil Nadu | Public Transport | Government Scheme',
    venue: 'Koyambedu bus terminus, Chennai',
    trendingDetails: `
<p>
  The Tamil Nadu Government launched the expanded <b>Vettri Payanam Thittam on October 2, 2026</b>, extending free bus travel for women and transgender persons to additional categories of government-operated buses. Chief Minister C. Joseph Vijay inaugurated the scheme at Chennai’s Koyambedu bus terminus. The programme covers <b>12,695 buses operated by seven state transport undertakings</b>, aiming to reduce travel expenses and improve access to education, employment, healthcare and other essential services.
</p>

<h3>Key Features of Vettri Payanam Thittam</h3>

<ul>
  <li><b>Launch Date:</b> October 2, 2026</li>
  <li><b>Launched By:</b> Tamil Nadu Government</li>
  <li><b>Beneficiaries:</b> Women and transgender persons</li>
  <li><b>Buses Covered:</b> 12,695 government buses</li>
  <li><b>Transport Services:</b> Express, Limited Stop Service (LSS), Deluxe, Mofussil Ordinary and eligible Ghat Ordinary buses</li>
  <li><b>Main Objective:</b> To make public transportation more affordable and accessible across Tamil Nadu.</li>
</ul>

<h3>Bus Services Covered Under the Scheme</h3>

<p>
  The expanded Vettri Payanam scheme includes eligible Express, LSS and Deluxe buses operating in urban and city areas, Mofussil Ordinary buses, and Ghat Ordinary buses on hill routes exceeding 40 kilometres. Existing free travel benefits on Ordinary Town buses and eligible Ghat Ordinary services are also continued.
</p>

<h3>Benefits of the Scheme</h3>

<p>
  The scheme helps reduce commuting costs for women and transgender passengers, supporting travel for education, employment, healthcare and everyday needs. The government expects approximately 84.32 lakh women to benefit daily.
</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Vetri Payanam Thittam: Which Buses Are Free for Women in TN?',
      desc: '12,695 government buses are now free for women and transgender persons under Vetri Payanam Thittam, including Express, LSS, Deluxe, Mofussil and Ghat services.',
      url: 'https://www.superchennai.com/trending-chennai/vetri-payanam-thittam-free-bus-women',
    },
  },
  {
    id: 102361,
    name: 'Karpagam Cinemas to Enter Chennai with Five-Screen Multiplex in Medavakkam',
    slug: 'karpagam-theatre-chennai-medavakkam',
    para: 'Coimbatore-based Karpagam Cinemas is set to enter the Chennai market with a new five-screen multiplex planned in the Medavakkam–Santhoshapuram area. ',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Cinema | Entertainment | Chennai Updates',
    Homeimage: '/images/Karpagam.jpg',
    image: '/images/Karpgam2.jpg',
    link: '/trending-chennai/karpagam-theatre-chennai-medavakkam',
    genre: 'Cinema | Entertainment | Chennai Updates',
    venue: 'Medavakkam / Santhoshapuram, Chennai, near Ruby Elite',
    trendingDetails: `
<p>
  Coimbatore-based Karpagam Cinemas is set to enter the Chennai market with a new five-screen multiplex planned in the Medavakkam–Santhoshapuram area. The upcoming cinema complex will be located next to Ruby Elite, marking the brand’s expansion into Chennai’s entertainment and movie exhibition sector.
</p>

<p><b>Key Details</b></p>

<ul>
  <li><b>Cinema Brand:</b> Karpagam Cinemas</li>
  <li><b>Origin:</b> Coimbatore, Tamil Nadu</li>
  <li><b>Location:</b> Medavakkam / Santhoshapuram, Chennai, near Ruby Elite</li>
  <li><b>Format:</b> Five-screen multiplex</li>
  <li><b>Expansion:</b> First planned entry into the Chennai market</li>
</ul>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Karpagam Theatre Chennai Brings 5 Screens to Medavakkam Soon',
      desc: 'From Coimbatore to Chennai: the planned Karpagam theatre Chennai is a five-screen multiplex in Medavakkam-Santhoshapuram, near Ruby Elite. Opening date awaited.',
      url: 'https://www.superchennai.com/trending-chennai/karpagam-theatre-chennai-medavakkam',
    },
  },
  {
    id: 102360,
    name: 'Ferrari Chennai Showroom - Coming soon',
    slug: 'ferrari-showroom-chennai-coming-soon',
    para: 'Ferrari is set to strengthen its presence in India with a new luxury car dealership in Chennai, expected to open by the end of 2026. ',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Automobiles | Business | Chennai Updates',
    Homeimage: '/images/Ferrai2.jpg',
    image: '/images/Ferrari.jpg',
    link: '/trending-chennai/ferrari-showroom-chennai-coming-soon',
    genre: 'Automobiles | Business | Chennai Updates',
    venue: 'Chennai, Tamil Nadu',
    trendingDetails: `
<p>
  Ferrari is set to strengthen its presence in India with a new luxury car dealership in Chennai, expected to open by the end of 2026. The upcoming Ferrari showroom will be operated by the Navnit Group, marking the Italian luxury sports car brand’s first dealership in South India. This expansion will increase Ferrari’s retail network in India to five cities, reflecting the growing interest in premium sports cars and luxury automotive brands across the country.
</p>

<h3>Ferrari’s Expansion in the Indian Luxury Car Market</h3>

<p>
  Ferrari’s planned Chennai dealership is part of its broader strategy to expand its reach in India’s luxury automobile market. Alongside the upcoming Ahmedabad showroom, the Chennai facility is expected to extend the brand’s presence beyond its existing markets in New Delhi, Mumbai and Bengaluru.
</p>

<p>
  Rising demand for luxury cars, interest in high-performance sports vehicles and potential benefits from the proposed India–European Union trade agreement are among the factors drawing attention to the premium automotive sector. Events such as Universo Ferrari have also helped showcase the brand’s heritage and appeal to Indian enthusiasts.
</p>

<p>
  The upcoming Ferrari showroom in Chennai will offer a new point of contact for customers in Tamil Nadu and neighbouring South Indian markets interested in the iconic Italian sports car brand.
</p>

<p><b>Ferrari Chennai Dealership – Key Details</b></p>

<ul>
  <li><b>Dealership Partner:</b> Navnit Group</li>
  <li><b>Expected Opening:</b> By the end of 2026</li>
  <li><b>Location:</b> Chennai, Tamil Nadu</li>
  <li><b>Brand:</b> Ferrari</li>
  <li><b>Expansion Significance:</b> First Ferrari dealership in South India</li>
  <li><b>India Network:</b> Five cities following the planned expansion</li>
</ul>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Ferrari Showroom Chennai Coming Soon as India Demand Rises',
      desc: 'Ferrari showroom Chennai will join Delhi, Mumbai, Bengaluru and Ahmedabad. With sales up 28.6% and India-EU FTA duty cuts due in 2027, buyers are booking early.',
      url: 'https://www.superchennai.com/trending-chennai/ferrari-showroom-chennai-coming-soon',
    },
  },
  {
    id: 102359,
    name: 'Rolls-Royce Showroom Chennai Opens on GST Road, Meenambakkam',
    slug: 'rolls-royce-showroom-chennai-meenambakkam',
    para: 'Rolls-Royce Motor Cars inaugurated its newly redesigned  ',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Automobiles | Business | Chennai Updates',
    Homeimage: '/images/Roll.jpg',
    image: '/images/rolles-one.jpg',
    link: '/trending-chennai/rolls-royce-showroom-chennai-meenambakkam',
    genre: 'Automobiles | Business | Chennai Updates',
    venue: 'No. 20, Grand Southern Trunk Road, Meenambakkam, Chennai, Tamil Nadu 600016',
    trendingDetails: `
<p>
  Rolls-Royce Motor Cars inaugurated its newly redesigned luxury showroom in Meenambakkam, Chennai, on <b>October 15, 2026</b>. Situated along Grand Southern Trunk Road (GST Road), the showroom is managed by its authorised partner, KUN Exclusive. It is the first Rolls-Royce showroom in India to showcase the brand’s latest global retail design.
</p>

<p><b>Key Details</b></p>

<ul>
  <li><b>Address:</b> No. 20, Grand Southern Trunk Road, Meenambakkam, Chennai, Tamil Nadu 600016</li>
  <li><b>Inauguration Date:</b> October 15, 2026</li>
  <li><b>Operator:</b> KUN Exclusive</li>
</ul>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Rolls-Royce Showroom Chennai Opens on GST Road, Meenambakkam',
      desc: 'Rolls-Royce showroom Chennai opens at No. 20, GST Road, Meenambakkam. Run by KUN Exclusive, it features a Bespoke Commissioning Atelier for personalised cars.',
      url: 'https://www.superchennai.com/trending-chennai/rolls-royce-showroom-chennai-meenambakkam',
    },
  },
  {
    id: 112359,
    name: 'A LITTLE GREEN GETAWAY IN THE HEART OF CHENNAI! 🌿',
    slug: 'ramapuram-central-park-green-space-for-residents',
    para: 'Rolls-Royce Motor Cars inaugurated its newly redesigned  ',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Chennai updates',
    Homeimage: '/images/Golden-Hour-mobile.png',
    image: '/images/Golden-Hour-desktop.png',
    link: '/trending-chennai/ramapuram-central-park-green-space-for-residents',
    genre: 'Chennai updates',
    venue: '',
    trendingDetails: `

    <p>
      Take a refreshing break from the busy city surroundings at Ramapuram Central Park, a pleasant green space that offers a peaceful outdoor experience for visitors of all ages. Surrounded by greenery, the park provides a welcoming setting for morning walks, evening strolls, light exercise and spending quality time with family.
    </p>

<p>Whether you want to enjoy some fresh air, relax after a long day or take a quiet break from your daily routine, Ramapuram Central Park is a lovely neighbourhood destination for outdoor relaxation in Ramapuram, Chennai.</p>

`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Ramapuram Central Park: A Daily Green Space for Residents',
      desc: 'Ramapuram Central Park gives local residents one open space to walk, work out, skate and play, so families and seniors can stay active without leaving the area.',
      url: 'https://www.superchennai.com/trending-chennai/ramapuram-central-park-green-space-for-residents',
    },
  },
  {
    id: 102751,
    name: 'NAGESWARA RAO PARK REOPENS WITH A FRESH NEW LOOK! ',
    slug: 'nageswara-rao-park-mylapore-chennai-reopens',
    para: 'NAGESWARA RAO PARK REOPENS WITH A FRESH NEW LOOK! ',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Chennai updates',
    Homeimage: '/images/nageswara-rao-park-homepage.jpeg',
    image: '/images/nageswara-rao-park-detailpage.jpeg',
    link: '/trending-chennai/nageswara-rao-park-mylapore-chennai-reopens',
    genre: 'Chennai updates',
    venue: '',
    trendingDetails: `
<p>
 Mylapore’s popular green space, Nageswara Rao Park, has reopened following a major ₹8.49 crore renovation, bringing upgraded recreational facilities and a refreshed outdoor experience for Chennai residents.
</p>

<p><b>What’s New at the Park?</b></p>

<ul>
  <li><b>1.6 km</b> improved walking and jogging track</li>
  <li><b>7,532 sq. ft.</b> dedicated children’s play area</li>
  <li>Open-air badminton court</li>
  <li><b>28 </b>varieties of plants and greenery</li>
  <li>Two beautifully designed decorative fountains</li>
  <li>Renovated restrooms and improved visitor facilities</li>
</ul>

<p>A refreshed neighbourhood destination for morning walks, outdoor activities and family time in Mylapore, Chennai! </p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Nageswara Rao Park 2.0 Reopens With a Fresh New Look',
      desc: 'Nageswara Rao Park in Mylapore has reopened, offering residents greener spaces, improved amenities and a refreshing setting for daily walks and recreation.',
      url: 'https://www.superchennai.com/trending-chennai/nageswara-rao-park-mylapore-chennai-reopens',
    },
  },
  {
    id: 102399,
    name: 'Smart traffic lights in Chennai by December 2026',
    slug: 'chennai-smart-traffic-signals',
    para: 'Smart traffic lights in Chennai by December 2026',
    TrendingCalendarMonth: '2026',
    TrendingCalendarTime: '',
    TrendingCalendarCategory: 'Chennai updates',
    Homeimage: '/images/smart-traffic-home.jpeg',
    image: '/images/smart-traffic-detail.jpeg',
    link: '/trending-chennai/chennai-smart-traffic-signals',
    genre: 'Chennai updates',
    venue: 'December 2026',
    trendingDetails: `
<p>

Chennai will be equipped with an Intelligent Transportation System (ITS) by December 2026.
</p>

<p>The installation of smart traffic light systems will allow automated adjustments to be made to the timing of the traffic light signals, depending on the number of vehicles on the road. This will reduce delays at traffic lights, and hence reduce congestion. As a result, people will find it more convenient to get around.</p>

<p>Chennai commuters may soon get faster commutes with less delay at traffic lights.</p>
`,
    TrendingLink: '',
    YoutubeLink: '',
    meta: {
      title: 'Smart Traffic Lights Launching in Chennai Traffic Signals',
      desc: "Chennai's traffic is getting smarter! Discover how AI-powered traffic signals and real-time monitoring are transforming 165 junctions across the city.",
      url: 'https://www.superchennai.com/trending-chennai/chennai-smart-traffic-signals',
    },
  },
];

function stripTagsToText(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<\/(p|h1|h2|h3|h4|h5|h6|ul|ol|div)>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function buildLexicalFromHtml(htmlOrText: string, fallbackText: string) {
  const plain = stripTagsToText(htmlOrText) || fallbackText
  const blocks = plain.split(/\n\n+/).filter(Boolean)

  const children: Array<Record<string, unknown>> = []

  for (const block of blocks) {
    const lines = block.split('\n').filter((l) => l.trim().length > 0)

    for (const line of lines) {
      const cleanLine = line.replace(/^[•\-*]\s*/, '• ').trim()
      children.push({
        type: 'paragraph',
        version: 1,
        format: '',
        indent: 0,
        direction: 'ltr',
        children: [
          {
            type: 'text',
            version: 1,
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
            text: cleanLine,
          },
        ],
      })
    }
  }

  return {
    root: {
      type: 'root',
      version: 1,
      format: '',
      indent: 0,
      direction: 'ltr',
      children:
        children.length > 0
          ? children
          : [
              {
                type: 'paragraph',
                version: 1,
                format: '',
                indent: 0,
                direction: 'ltr',
                children: [
                  {
                    type: 'text',
                    version: 1,
                    detail: 0,
                    format: 0,
                    mode: 'normal',
                    style: '',
                    text: fallbackText,
                  },
                ],
              },
            ],
    },
  }
}

async function ensureEventCategories(payload: Payload, rawCategory?: string) {
  const names = (rawCategory || 'Chennai Updates')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean)

  const ids: (string | number)[] = []

  for (const title of names) {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '')

    const found = await payload.find({
      collection: 'trendingEventsCategories',
      where: {
        slug: {
          equals: slug,
        },
      },
      limit: 1,
      overrideAccess: true,
    })

    if (found.docs?.[0]) {
      ids.push(found.docs[0].id)
    } else {
      const created = await payload.create({
        collection: 'trendingEventsCategories',
        data: {
          title,
          slug,
          description: 'Auto-seeded category',
        },
        overrideAccess: true,
      })
      ids.push(created.id)
    }
  }

  return ids
}

async function ensureLocation(payload: Payload, venue?: string) {
  const locality = (venue || 'Chennai').split('|')[0]?.split(',')[0]?.trim() || 'Chennai'
  const value = `chennai-${locality
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')}`

  const found = await payload.find({
    collection: 'trendinglocations',
    where: {
      value: {
        equals: value,
      },
    },
    limit: 1,
    overrideAccess: true,
  })

  if (found.docs?.[0]) {
    return found.docs[0].id
  }

  const created = await payload.create({
    collection: 'trendinglocations',
    data: {
      state: 'Tamil Nadu',
      city: 'Chennai',
      locality,
      label: `${locality}, Chennai`,
      value,
    },
    overrideAccess: true,
  })

  return created.id
}

export async function seedTrendingChennai(payload: Payload) {
  const results = []

  for (const item of STATIC_TRENDING_ITEMS) {
    const cleanSlug = item.slug
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '')

    const existingDoc = await payload.find({
      collection: 'trendingChennai',
      where: {
        slug: {
          equals: cleanSlug,
        },
      },
      limit: 1,
      overrideAccess: true,
    })

    if (existingDoc.docs?.[0]) {
      await payload.update({
        collection: 'trendingChennai',
        id: existingDoc.docs[0].id,
        overrideAccess: true,
        context: {
          disableRevalidate: true,
        },
        data: {
          content: buildLexicalFromHtml(
            item.trendingDetails,
            item.para || item.name.trim(),
          ) as never,
        } as never,
      })
      console.log(`[Seed] Updated content for "${cleanSlug}" (ID: ${existingDoc.docs[0].id}).`)
      results.push(existingDoc.docs[0])
      continue
    }

    const categoryIds = await ensureEventCategories(payload, item.TrendingCalendarCategory)
    const locationId = await ensureLocation(payload, item.venue)

    const doc = await payload.create({
      collection: 'trendingChennai',
      overrideAccess: true,
      context: {
        disableRevalidate: true,
      },
      data: {
        title: item.name.trim(),
        slug: cleanSlug,
        isFeatured: false,
        heroImage: null,
        content: buildLexicalFromHtml(item.trendingDetails, item.para || item.name.trim()) as never,
        trendingChennai: {
          image: null,
          title: item.name.trim(),
          description: item.meta?.desc || item.para || item.name.trim(),
          eventDates: [
            {
              date: '2026-01-01T00:00:00.000Z',
            },
          ],
          details: {
            duration: item.duration || undefined,
            genre: item.genre || item.TrendingCalendarCategory || undefined,
            location: locationId,
            isFree: false,
            familyFriendly: false,
          },
          trendingChennaiCategory: categoryIds,
          link: item.link || undefined,
          address: (item.venue || 'Chennai, Tamil Nadu').slice(0, 100),
        },
        meta: {
          title: item.meta?.title || item.name.trim(),
          description: item.meta?.desc || item.para || item.name.trim(),
          image: null,
        },
        _status: 'published',
      } as never,
    })

    console.log(`[Seed] Created "${cleanSlug}" (ID: ${doc.id})`)
    results.push(doc)
  }

  return results
}
