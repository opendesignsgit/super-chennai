export type SeedLocation = { name: string; link: string }
export type SeedPlace = { name: string; desc: string; locations: SeedLocation[] }
export type SeedCategory = {
    [x: string]: any; category: string; categoryParaGraph: string; places: SeedPlace[] 
}

export const cuisineSectionsSeedData: SeedCategory[] = [
  {
    "category": "Global & Continental Cuisine",
    "categoryParaGraph": "",
    "places": [
      {
        "name": "Fazari Restaurant",
        "desc": "Fazari Restaurant celebrated the grand opening of its fourth Chennai branch on September 30, 2026, with a ribbon-cutting ceremony led by Thiru. A. M. Shahjahan, Minister for Minorities Welfare and Waqf Board.\n\nEstablished in Chrompet in 2016, Fazari offers a diverse menu featuring Arabic flavours, Malabar favourites, tandoori dishes, and South Indian specialities, providing guests with a variety of culinary choices.",
        "locations": [
          {
            "name": "OMR",
            "link": "https://maps.app.goo.gl/YBPQhFZt5zJW73Yq7"
          }
        ]
      },
      {
        "name": "Livingroom Signature",
        "desc": "Livingroom Signature is a bar in Adyar, Chennai, featuring a curated selection of food, drinks, and entertainment.\n\nThroughout October 2026, the venue has announced a lineup of dining experiences, beverage offerings, and music events, giving guests opportunities to enjoy good food and live entertainment in a lively setting.",
        "locations": [
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/CMpiEejwRpX13p8r8"
          }
        ]
      },
      {
        "name": "The Brunch Theory",
        "desc": "The Brunch Theory is a stylish café on KNK Road, Nungambakkam, offering a unique blend of dining and retail experiences.\n\nIt serves creative Asian and Continental dishes, signature beverages, and indulgent desserts in a warm and inviting setting.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/oDNkME814vszYtcE9"
          }
        ]
      },
      {
        "name": "The Lab",
        "desc": "The Lab is a modern multi-level resto-café on TTK Road, Royapettah, offering a creative dining experience with Continental and Italian cuisine.\n\nKnown for its stylish interiors and DIY coffee bar, it's a favourite destination for evening meetups and late-night dining.",
        "locations": [
          {
            "name": "TTK Road",
            "link": "https://maps.app.goo.gl/rCGnzBiKQBkVdpAL7"
          }
        ]
      },
      {
        "name": "The Lab",
        "desc": "Lab X is a chemistry-themed café that opened in Royapettah, Chennai, on June 17, 2026.\n\nKnown for its experimental Italian and global comfort food, the café spans three floors with a premium gelato counter, a projector-equipped rooftop, and a vibrant late-night ambience.",
        "locations": [
          {
            "name": "Royapettah",
            "link": "https://maps.app.goo.gl/QcsNTY7L3YNidgKo7"
          }
        ]
      },
      {
        "name": "Pink Potato",
        "desc": "Pink Potato is a vibrant vegetarian fusion restaurant in Kilpauk, Chennai, relaunched around April 10, 2026.\n\nKnown for its signature Pink Potato starter, fusion dishes, and desserts like Saffron Panna Cotta, it offers a colourful and Insta-worthy dining experience.",
        "locations": [
          {
            "name": "Kilpauk",
            "link": "https://maps.app.goo.gl/HVRKZdf6Kpwnx5Vx6"
          }
        ]
      },
      {
        "name": "VGP Waghoba",
        "desc": "VGP Waghoba is a premium restaurant and social gaming destination at Phoenix Palladium Mall, Velachery.\n\nKnown for global cuisine like Nashville Burger, Pad Thai, Nasi Goreng, Paneer Tikka, and Pasta, it also features bowling, karaoke, arcade games, and golf simulators.",
        "locations": [
          {
            "name": "Velachery",
            "link": "https://maps.app.goo.gl/e6KEYsTLJMjSV48KA"
          }
        ]
      },
      {
        "name": "Open Crave Bunker",
        "desc": "Open Crave Bunker began operations in early 2026 as a modern American-style diner with an Indian fusion twist.\n\nIt focuses on affordable, quality, and seasonal food, offering a relaxed neighbourhood dining experience. Known for steaks and New York-style cheesecake, it also highlights nutrition details with a casual US-inspired vibe.",
        "locations": [
          {
            "name": "Teynampet",
            "link": "https://maps.app.goo.gl/BZwfaQ1A7K1BMUCQA"
          }
        ]
      },
      {
        "name": "Fusilli Reasons",
        "desc": "A budget-friendly vegetarian Italian spot known for affordable pasta, garlic breads, and nachos.\n\nRecently introduced Neapolitan-style pizzas and expanded to Anna Nagar with a cozy dining setup.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/iwdKSoDrMbjhrGYs9"
          }
        ]
      },
      {
        "name": "Pan Sauce Poetry",
        "desc": "A cozy European-style restaurant in R.A. Puram known for handmade pastas and artisanal sauces.\n\nFeatures a bohemian-chic vibe and affordable fine dining experience.",
        "locations": [
          {
            "name": "Raja Annamalaipuram",
            "link": "https://maps.app.goo.gl/2wfy7TMueSdGCJ9x7"
          }
        ]
      },
      {
        "name": "Vasco’s",
        "desc": "A premium all-day dining restaurant at Hilton Chennai serving global cuisine.\n\nKnown for live cooking stations, Sunday brunch, and modern interiors.",
        "locations": [
          {
            "name": "Guindy",
            "link": "https://maps.app.goo.gl/94CY9ukyC8rxHdT27"
          }
        ]
      },
      {
        "name": "The Great Escape Restaurant",
        "desc": "A lively pure-veg spot in Kilpauk, perfect for casual hangouts and relaxed dining with friends.\n\nKnown for its global flavours, cozy vibe, and a fun, easygoing atmosphere.",
        "locations": [
          {
            "name": "Kilpauk",
            "link": "https://share.google/c88wj1izm8FK0ECP8"
          }
        ]
      },
      {
        "name": "Thin Crust",
        "desc": "A newly launched, fully vegetarian restaurant known for its thin-crust pizzas, pasta, and classic Italian comfort dishes.",
        "locations": [
          {
            "name": "Gopalapuram",
            "link": "https://maps.app.goo.gl/85YnDb4Ln3WCmF8x7"
          }
        ]
      },
      {
        "name": "The Flying Elephant (Park Hyatt)",
        "desc": "Multi-level, multi-cuisine luxury dining",
        "locations": [
          {
            "name": "Little Mount",
            "link": "https://maps.app.goo.gl/wNfRs3sa8PwGxDVc6"
          }
        ]
      },
      {
        "name": "Azzuri Bay",
        "desc": "Mediterranean and Pan-Asian with a rooftop view",
        "locations": [
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/q8sgwJgNkvk3q2ZB7"
          }
        ]
      },
      {
        "name": "Wild Garden Café at Amethyst",
        "desc": "European café ambience with global bites",
        "locations": [
          {
            "name": "Royapettah",
            "link": "https://maps.app.goo.gl/gQKniPMnu8F6nzvEA"
          }
        ]
      },
      {
        "name": "Ciclo Café",
        "desc": "Cycling-themed bistro",
        "locations": [
          {
            "name": "Kotturpuram",
            "link": "https://maps.app.goo.gl/4bMpwNNLLnQPsV7k6"
          },
          {
            "name": "Annanagar East",
            "link": "https://maps.app.goo.gl/WUtw3ztNoNndD72GA"
          },
          {
            "name": "Uthandi",
            "link": "https://maps.app.goo.gl/iBcKDHBHG5W9poAp9"
          }
        ]
      },
      {
        "name": "Lloyd’s Tea House",
        "desc": "English-style café",
        "locations": [
          {
            "name": "Gopalapuram",
            "link": "https://maps.app.goo.gl/F1m6rEJ95b2nq3mdA"
          }
        ]
      },
      {
        "name": "Za Pizza Cafe",
        "desc": "Authentic Italian pizzas with fresh ingredients, cozy ambiance, perfect for casual bites and quick meals.",
        "locations": [
          {
            "name": "Nungambakkam ",
            "link": "https://maps.app.goo.gl/8vEDvZwaUF8VVQcr8"
          }
        ]
      },
      {
        "name": "Tuscana Pizzeria Wallace Garden",
        "desc": "Wood-fired pizzas, classic Italian flavors, vibrant setting, ideal for relaxed dining or late-night cravings.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/Ua2wAbFxsbtxRgwn8"
          }
        ]
      },
      {
        "name": "CIRO'S Pizzeria",
        "desc": "Handcrafted pizzas with authentic Italian taste, warm decor, and a lively, casual dining atmosphere.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/n94WauryRKWP2uCC7"
          },
          {
            "name": "Kottivakkam",
            "link": "https://maps.app.goo.gl/VgX1mMGRVnMnfbsF6"
          },
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/jVdTzBwz9kYgvzU48"
          },
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/dzJtSx7iS1wted5D8"
          }
        ]
      },
      {
        "name": "Pumpkin Tales Restaurant",
        "desc": "Charming decor, creative Italian and Continental menu, cozy vibe, and a focus on flavorful, fresh dishes.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/QPwbfxadQH2yNTeB6"
          }
        ]
      },
      {
        "name": "Lola's Pizzeria",
        "desc": "Casual pizzeria serving cheesy, flavorful pizzas with fresh toppings and vibrant, welcoming interiors.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/RU84uCdRnGAnoSrm6"
          }
        ]
      },
      {
        "name": "Nolita",
        "desc": "Trendy Italian restaurant in Chennai, modern cuisine, fresh ingredients, stylish plating, vibrant ambiance, popular dining spot.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/RU84uCdRnGAnoSrm6"
          },
          {
            "name": "Besant Nagar",
            "link": "https://maps.app.goo.gl/mvo69vSXuVFRj2wS6"
          }
        ]
      },
      {
        "name": "The Farm Restaurant",
        "desc": "Organic farm-to-table restaurant in Chennai, fresh ingredients, rustic ambiance, wholesome Italian and Continental dishes.",
        "locations": [
          {
            "name": "Semmancheri",
            "link": "https://maps.app.goo.gl/ookSXujVzYtySdAY8"
          }
        ]
      },
      {
        "name": "Little Italy",
        "desc": "Vegetarian Italian restaurant with fresh pizzas, flavorful pastas, inviting interiors, and a peaceful, casual vibe.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/7ccxBfkyA3p5CDZ17"
          }
        ]
      },
      {
        "name": "The Fat Boy",
        "desc": "Casual dining restaurant in Chennai, hearty pizzas, gourmet burgers, vibrant ambiance, multiple outlets, comfort food destination.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/GNXHugdrpi5BKH5VA"
          },
          {
            "name": "Shenoy Nagar",
            "link": "https://maps.app.goo.gl/2KYN3bYvnLgQ7Ad78"
          },
          {
            "name": "Besant Nagar",
            "link": "https://maps.app.goo.gl/rTLTGj4SXR58CPH37"
          }
        ]
      },
      {
        "name": "22 Constanzaa",
        "desc": "A Mediterranean cafe with a lively vibe, serving healthy dishes inspired by flavors from over 22 countries.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/ok9A3sQiUdjASJt29"
          }
        ]
      },
      {
        "name": "The Tuscan Table",
        "desc": "An artisanal boulangerie and cafe offering authentic French flavors with a contemporary twist.",
        "locations": [
          {
            "name": "RA Puram",
            "link": "https://maps.app.goo.gl/wVDngAoj4gLMeBaV9"
          }
        ]
      },
      {
        "name": "Lazy Leopard",
        "desc": "A hidden gem in Gopalapuram, Lazy Leopard serves pizzas with authentic Neapolitan roots. The crusts are light yet flavorful, and their toppings bring a perfect balance of freshness and indulgence.",
        "locations": [
          {
            "name": "Gopalapuram",
            "link": "https://maps.app.goo.gl/FZp4caeX6LpyCBFC7 "
          }
        ]
      },
      {
        "name": "Lina's Brickoven",
        "desc": "If you’re craving a proper New York slice, Lina’s Brickoven is the go-to spot. Their pizzas are generously cheesy, with thin crispy bases and inventive toppings like potato that keep people coming back.",
        "locations": [
          {
            "name": "T. Nagar",
            "link": "https://maps.app.goo.gl/AyaWMQ2ks7ZemhsS7"
          }
        ]
      },
      {
        "name": "Za Pizza Café",
        "desc": "Za Pizza Café is a vibrant New York–style pizza café offering a mix of pizzas, pastas, and classic sides in a cheerful diner-inspired space. It provides dine-in, takeaway, and delivery options, with halal-certified meats and a separate vegetarian menu.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/CtBDt69QsLWLfu8B6"
          }
        ]
      }
    ]
  },
  {
    "category": "Asian Cuisine",
    "categoryParaGraph": "",
    "places": [
      {
        "name": "OPM 2.0",
        "desc": "OPM 2.0 at The Accord Metropolitan, T. Nagar, Chennai, offers an upgraded rooftop dining experience with pan-Asian cuisine, premium seafood, and signature cocktails.\n\nLocated on G.N. Chetty Road, the open-air venue features modern décor, water elements, and panoramic sunset views.",
        "locations": [
          {
            "name": "T. Nagar",
            "link": "https://maps.app.goo.gl/q4uKfDRVaxQBXGq1A"
          }
        ]
      },
      {
        "name": "Double Dashi",
        "desc": "Double Dashi is a lively Japanese and Asian-fusion café in Anna Nagar East with a Tokyo-inspired ambience.\n\nFeaturing a nostalgic PS2 gaming zone, it serves ramen, Asian favourites, and signature dishes for casual dining and hangouts.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/n28xBV9EfzaAAxsG6"
          }
        ]
      },
      {
        "name": "Koiro – The Asian Bar & Kitchen",
        "desc": "Koiro – The Asian Bar & Kitchen is a vibrant underground dining destination in RA Puram serving authentic Japanese, Korean, and Thai cuisine.\n\nKnown for its Tokyo-inspired interiors, handcrafted cocktails, and flavourful Asian dishes, it's a popular evening dining spot.",
        "locations": [
          {
            "name": "RA Puram",
            "link": "https://maps.app.goo.gl/sauFdevcCYqmVA5z9"
          }
        ]
      },
      {
        "name": "Copper Elite",
        "desc": "Copper Elite is a newly launched restaurant in Chromepet, Chennai, serving Arabian and South Indian fusion cuisine.\n\nPopular for its unlimited buffet featuring 40+ dishes, including multiple varieties of biryani and authentic Yemeni Mandi.",
        "locations": [
          {
            "name": "Chromepet",
            "link": "https://maps.app.goo.gl/FMDhNBTqfdt1ZNe76"
          }
        ]
      },
      {
        "name": "SS Hyderabad Biryani",
        "desc": "SS Hyderabad Biryani opened its new branch in Porur, Chennai, featuring its famous Hyderabadi Dum Biryani.\n\nKnown for flavourful chicken biryani, generous meal portions, and quick casual dining service with exciting opening offers.",
        "locations": [
          {
            "name": "Porur",
            "link": "https://maps.app.goo.gl/fvGvzsx2dnN4TdD69"
          }
        ]
      },
      {
        "name": "Fu Fu",
        "desc": "Fu Fu, a vibrant Asian fusion restaurant in Alwarpet, Chennai, opened in January 2026 on C. P. Ramaswamy Iyer Road.\n\nIt offers a bold mix of Japanese, Thai, Korean, and more cuisines in a fun, neon-lit, tiger-themed setting. Known for creative dishes and quirky drinks, it delivers a lively, high-energy dining experience.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/c1DJurNThK7sv3KZ8"
          }
        ]
      },
      {
        "name": "Penang by Crystal Woo",
        "desc": "A Malaysian-Asian restaurant reimagined from Crystal Woo Dimsum House.\n\nServes authentic Malaysian, Chinese, and Thai dishes like dim sum, nasi lemak, and roti canai with lively interiors and open kitchen.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/2TxCe4xg1tXWbnQ78"
          }
        ]
      },
      {
        "name": "Zhouyu - A Chinese Kitchen",
        "desc": "Upscale restaurant serving authentic Sichuan, Hunan, and Cantonese cuisine.\n\nPopular for dim sums, claypot rice, and hand-pulled noodles.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/NU3CtzUcDYxDYFKy6"
          }
        ]
      },
      {
        "name": "China XO",
        "desc": "Premium dining at The Leela Palace with authentic Cantonese and Sichuan cuisine.\n\nKnown for sea views, dim sum kitchen, and signature Peking duck.",
        "locations": [
          {
            "name": "Raja Annamalaipuram",
            "link": "https://maps.app.goo.gl/52jMu3dETPfyDjft7"
          }
        ]
      },
      {
        "name": "Chapy Chay",
        "desc": "Interactive Asian dining experience with build-your-own stir-fry.\n\nElegant red-themed ambiance with customizable meals.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/YMCmQtmPru7drjuT6"
          }
        ]
      },
      {
        "name": "Mainland China",
        "desc": "Popular chain offering Chinese, Thai, and Asian cuisine.\n\nKnown for buffets, Crackling Spinach, and premium dining experience.",
        "locations": [
          {
            "name": "Teynampet",
            "link": "https://maps.app.goo.gl/WcYTcdUPRogxLEdr8"
          }
        ]
      },
      {
        "name": "Golden Dragon",
        "desc": "Award-winning fine dining Chinese restaurant.\n\nFamous for Peking duck, dim sums, and premium tea selection.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/Vv5XRCsmYadQocmUA"
          }
        ]
      },
      {
        "name": "Samchon Bunsik",
        "desc": "Authentic Korean street food restaurant.\n\nPopular for tteokbokki, corndogs, and Korean fried chicken.",
        "locations": [
          {
            "name": "Thiruvanmiyur",
            "link": "https://maps.app.goo.gl/RSJSvbgSQX5kRG7d9"
          }
        ]
      },
      {
        "name": "North East Kitchen",
        "desc": "Authentic Northeast Indian and Korean cuisine.\n\nKnown for pork dishes, momos, and thukpa.",
        "locations": [
          {
            "name": "Egmore",
            "link": "https://maps.app.goo.gl/VTy85VTvgzcGyBM47"
          },
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/7oMjwmKVzvC3SBbP8"
          }
        ]
      },
      {
        "name": "Enoki Pan Asian Story",
        "desc": "Pan-Asian restaurant offering sushi, dim sums, and curries.\n\nGreat for casual dining and date nights.",
        "locations": [
          {
            "name": "Egmore",
            "link": "https://maps.app.goo.gl/5CVHiFmxgmQU9h286"
          }
        ]
      },
      {
        "name": "Asian Hive",
        "desc": "Award-winning Pan-Asian restaurant.\n\nServes Thai, Chinese, Japanese dishes including ramen and dumplings.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/ckyZ7KxHrsDnJCYj6"
          }
        ]
      },
      {
        "name": "Jalpaan",
        "desc": "An upscale pure vegetarian restaurant offering a delightful mix of North Indian, Italian, and Pan-Asian cuisines, perfect for a refined multi-cuisine dining experience.",
        "locations": [
          {
            "name": "T.Nagar",
            "link": "https://maps.app.goo.gl/avN2r4L9Qq22LvDbA"
          }
        ]
      },
      {
        "name": "Zaafrin’s Mandi House",
        "desc": "Authentic Arabian flavors brought to life with traditional mandi rice and juicy meats. A must-visit for anyone craving rich, aromatic Middle Eastern cuisine.",
        "locations": [
          {
            "name": "Porur",
            "link": "https://maps.app.goo.gl/L196AJoKJN5p5Pq16"
          }
        ]
      },
      {
        "name": "BAMboo Kitchen",
        "desc": "A cozy Asian dining spot offering authentic Thai and Chinese flavors with a modern twist. Known for its warm ambiance and aromatic stir-fries.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/xzXA4FAj3jiCkoqh9"
          }
        ]
      },
      {
        "name": "Soy Soi",
        "desc": "Southeast Asian street-style dishes",
        "locations": [
          {
            "name": "Royapettah",
            "link": "https://maps.app.goo.gl/FtBBNvQxvkG6vDAv8"
          }
        ]
      },
      {
        "name": "Benjarong",
        "desc": "Elegant Thai dining",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/DmpvYVkTnWpMjd2T7"
          }
        ]
      },
      {
        "name": "Teppan",
        "desc": "Japanese grill and sushi bar",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/1Zkfc8PKvzk38bRXA"
          }
        ]
      },
      {
        "name": "Va Pho",
        "desc": "Youthful Pan-Asian diner",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/vaUtK5Zr62FPS9C87"
          }
        ]
      },
      {
        "name": "Mandarin Chinese Restaurant",
        "desc": "Classic Chinese comfort food",
        "locations": [
          {
            "name": "Gopalapuram",
            "link": "https://maps.app.goo.gl/EfwGbvTNXaG1JYCt9"
          },
          {
            "name": "Nandanam",
            "link": "https://maps.app.goo.gl/XWr1FJRRf6ZxLis38"
          }
        ]
      },
      {
        "name": " Moutan by Tawan Maami",
        "desc": "A bubble tea café offering boba drinks and light Asian snacks like mochi and onigiri in a vibrant setting.",
        "locations": [
          {
            "name": "T.nagar ",
            "link": "https://maps.app.goo.gl/f7StGwp4fRfq6EbZA"
          }
        ]
      },
      {
        "name": " Brews and beyond",
        "desc": "Brews & Beyond is a specialty café serving handcrafted coffees, fast food, and indulgent desserts. It blends cozy vibes with a vibrant café culture for every coffee lover. ",
        "locations": [
          {
            "name": "Besant Nagar  ",
            "link": "https://maps.app.goo.gl/mYA7UjzD9bniW9D58 "
          },
          {
            "name": "Nungambakkam ",
            "link": "https://maps.app.goo.gl/MgNV5QgT4BkJEPsd6 "
          }
        ]
      }
    ]
  },
  {
    "category": "Cafés & Casual Bites",
    "categoryParaGraph": "",
    "places": [
      {
        "name": "Guhan Cafe",
        "desc": "Guhan Cafe officially launched on October 21, 2026. The new culinary venture comes from the renowned House of Arusuvai Arasu (famous for their iconic catering legacy in Chennai).",
        "locations": [
          {
            "name": "Mogappair, ECR",
            "link": "https://maps.app.goo.gl/Bjd8fitozm4D5wqU7"
          }
        ]
      },
      {
        "name": "Aswin Sweets",
        "desc": "Aswin Sweets is a snack bar offering a variety of sweets, savoury snacks, and quick bites. Its new branch opened on October 2, 2026, with special opening-day discounts on sweets and snacks.\n\nThe menu includes rasagulla, gulab jamun, baklava, pani puri, bhel puri, samosas, momos, burgers, shawarma, waffles, dosa, pav bhaji, tandoori chai, fresh juices, and milkshakes.",
        "locations": [
          {
            "name": "T. Nagar",
            "link": "https://maps.app.goo.gl/L53CzrZgTnBQNFN6A"
          }
        ]
      },
      {
        "name": "Shree Anandhaas Sweets & Snacks",
        "desc": "Shree Anandhaas Sweets & Snacks opened its new branch on October 5, 2026, from 7:15 AM onwards.\n\nThe shop offers a range of traditional Indian sweets, crunchy savouries, and chaat varieties. Customers can also order their favourite sweets and snacks online through Swiggy and Zomato, with surprise gifts offered as part of the branch launch.",
        "locations": [
          {
            "name": "Kilpauk",
            "link": "https://maps.app.goo.gl/DvL84zrV8s2qTSga7"
          }
        ]
      },
      {
        "name": "EasyBites",
        "desc": "EasyBites launched its first flagship dine-in outlet on KNK Road, Chennai, with store hours from 10 AM to Midnight.\n\nLaunch offers included Chilly Cheesy Fries ₹29, Fries + Popcorn ₹49, 2 Pc Crispy Chicken ₹79, and 4 Strips + 4 Wings ₹99. Special offers were available until July 26.",
        "locations": [
          {
            "name": "KNK Road",
            "link": "https://maps.app.goo.gl/nqY9eKEnerGy7DN37"
          }
        ]
      },
      {
        "name": "Beachville Coffee Roasters",
        "desc": "Beachville Coffee Roasters expanded with its second café in Thiruvanmiyur, Chennai, following the success of its flagship outlet in Alwarpet.\n\nThe new café is located on Second Seaward Road, Valmiki Nagar, offering its signature specialty coffee and café experience.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/y43s7SpYsFyV1qk28"
          }
        ]
      },
      {
        "name": "Inizio Café",
        "desc": "Inizio Café opened near Padi on Park Road, Chennai, serving speciality coffee alongside a diverse menu of comfort food.\n\nMenu highlights include burgers, sandwiches, pizza momos, BBQ, waffles, loaded milkshakes, and speciality coffee.",
        "locations": [
          {
            "name": "Anna Nagar West",
            "link": "https://maps.app.goo.gl/vyVP9rjwMbGpE5CF7"
          }
        ]
      },
      {
        "name": "Backstory Coffee",
        "desc": "Backstory Coffee is a peaceful garden-style café in Alwarpet with cozy indoor seating and a pet-friendly outdoor space.\n\nKnown for its relaxing ambience and specialty coffee, it's ideal for casual meetups and work sessions.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/YnebJNaPrDXoWhQG9"
          }
        ]
      },
      {
        "name": "Level 6 Cafe",
        "desc": "Level 6 Cafe is a stylish pure vegetarian café and shisha lounge in Chetpet.\n\nOffering quick bites, refreshing beverages, and a cozy ambience, it's a popular destination for late-night outings and casual meetups.",
        "locations": [
          {
            "name": "Chetpet",
            "link": ""
          }
        ]
      },
      {
        "name": "High On Coffee (HOC)",
        "desc": "High On Coffee (HOC) is a modern café in Egmore known for handcrafted coffee and signature beverages.\n\nWith cozy seating and a welcoming atmosphere, it's an ideal place for casual catch-ups, work sessions, or relaxing over coffee.",
        "locations": [
          {
            "name": "Egmore",
            "link": "https://maps.app.goo.gl/ioWcCBr5AZiDvsax7"
          }
        ]
      },
      {
        "name": "Suto Café",
        "desc": "Suto Café is a newly opened pure-vegetarian café on Manickeswari Road in Kilpauk, Chennai, launched on June 8, 2026.\n\nIt offers a fully vegetarian and Jain-friendly menu in a modern setting, with extended service hours until 2:00 AM, making it a late-night dining spot in the area.",
        "locations": [
          {
            "name": "Kilpauk",
            "link": "https://maps.app.goo.gl/aEJEARftCm4ySy876"
          }
        ]
      },
      {
        "name": "Café Whoop",
        "desc": "Café Whoop is a stylish café located near the Shenoy Nagar West–Anna Nagar East border in Chennai.\n\nKnown for its cozy indoor and outdoor seating, relaxed atmosphere for work or meetups, and a pickleball court next door, it offers a comfortable space for both casual dining and social gatherings.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/wztbhig3Jqf5cr1K9"
          }
        ]
      },
      {
        "name": "Moksha Morsel",
        "desc": "Moksha Morsel is a newly launched gelato dessert spot in Anna Nagar, Chennai.\n\nKnown for premium gelato scoops and a peaceful dessert experience with rich and creamy frozen treats.",
        "locations": [
          {
            "name": "Anna Nagar East",
            "link": "https://maps.app.goo.gl/hmvmmUMSA8h7KuRg9"
          }
        ]
      },
      {
        "name": "Arctic 7",
        "desc": "Arctic 7 is a newly opened food spot in Medavakkam, Chennai, launched on April 19, 2026.\n\nKnown for stacked sandwiches, juicy burgers, crispy fries, and a vibrant casual dining vibe.",
        "locations": [
          {
            "name": "Medavakkam",
            "link": "https://maps.app.goo.gl/p5jyJZvcSFozQsTr6"
          }
        ]
      },
      {
        "name": "Ravellé Bistro",
        "desc": "Ravellé Bistro is a newly opened (2026) rooftop art café in Potheri, Chennai, located on Bajanai Kovil Street.\n\nIt offers gourmet food and artisanal coffee in a calm, creative setting with art, music, and occasional open-mic events. Featuring Italian, Asian, and American dishes, it’s a cozy hangout spot open daily from 12 PM to 11 PM.",
        "locations": [
          {
            "name": "Kattankulathur",
            "link": "https://maps.app.goo.gl/Pr69TRHrofoX9xQZ8"
          }
        ]
      },
      {
        "name": "Sando Society",
        "desc": "A trendy café serving Japanese-style fluffy shokupan sandwiches.\n\nKnown for its vibrant vibe, live counter, and thick, flavor-packed sandwiches.",
        "locations": [
          {
            "name": "Besant Nagar",
            "link": "https://maps.app.goo.gl/RX5hW4udq2r76xTU9"
          }
        ]
      },
      {
        "name": "Aarzoo Cafe",
        "desc": "A stylish vegetarian café with pastel-themed, Instagram-worthy interiors.\n\nPopular for fusion desserts like Lotus Biscoff cheesecake, falooda, and late-night workspace vibe (open till 2 AM).",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/WojdvPse9hrneFVh8"
          }
        ]
      },
      {
        "name": "Bold Roastery Coffee",
        "desc": "A trendy café inside a pickleball arena built around a lifestyle experience.\n\nServes specialty coffee, chutney cheese sandwiches, and protein-rich dishes in a relaxed setting.",
        "locations": [
          {
            "name": "T Nagar",
            "link": "https://maps.app.goo.gl/TCwRpvBmH1fDQb9s7"
          }
        ]
      },
      {
        "name": "Amadora Gourmet Ice Cream",
        "desc": "A premium dessert brand known for artisanal, small-batch ice creams and sorbets.\n\nOffers rich flavors and desserts across multiple Chennai locations.",
        "locations": [
          {
            "name": "Thousand Lights",
            "link": "https://maps.app.goo.gl/G3KktR8mHsZ1CYnJ7"
          },
          {
            "name": "T Nagar",
            "link": "https://maps.app.goo.gl/5c2fmUbFzcR2vbo27"
          },
          {
            "name": "Kotturpuram",
            "link": "https://maps.app.goo.gl/bDLfonZ4ZXsdPr5WA"
          },
          {
            "name": "Anna Nagar East",
            "link": "https://maps.app.goo.gl/YDyUF3CwE4rjgPgY8"
          },
          {
            "name": "Velachery",
            "link": "https://maps.app.goo.gl/M5B5dSxN1mVbr87j8"
          },
          {
            "name": "Injambakkam",
            "link": "https://maps.app.goo.gl/LLT1aJGYzsrSS49t9"
          }
        ]
      },
      {
        "name": "The Cozy Nook",
        "desc": "Vegetarian multi-cuisine café with a cozy ambiance.\n\nGreat for board games and relaxed meetups.",
        "locations": [
          {
            "name": "Kilpauk",
            "link": "https://maps.app.goo.gl/tKSud3grQJbcMRJ36"
          }
        ]
      },
      {
        "name": "Amora",
        "desc": "Trendy café with pizzas, pasta, burgers, and beverages.\n\nKnown for aesthetic interiors and relaxed vibe.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/PHD2SSwdzpG5mK1aA"
          }
        ]
      },
      {
        "name": "Bold Coffee",
        "desc": "Pet-friendly café with specialty brews.\n\nFamous for edible cups and creative coffee options.",
        "locations": [
          {
            "name": "T Nagar",
            "link": "https://maps.app.goo.gl/5A7ZsfcFVjApgfj17"
          }
        ]
      },
      {
        "name": "Amadora",
        "desc": "Premium dessert spot offering artisanal ice creams and sorbets.\n\nKnown for unique flavors and indulgent desserts.",
        "locations": [
          {
            "name": "T Nagar",
            "link": "https://maps.app.goo.gl/MZHytD3EreWfrhyx8"
          }
        ]
      },
      {
        "name": "The Open Cup",
        "desc": "Garden-themed café with cozy glasshouse vibe.\n\nKnown for grills, desserts, and scenic seating.",
        "locations": [
          {
            "name": "Chetpet",
            "link": "https://maps.app.goo.gl/9bhrrDL63uuj53CM6"
          }
        ]
      },
      {
        "name": "Aarzoo",
        "desc": "Late-night vegetarian café with aesthetic interiors.\n\nOffers desserts, Wi-Fi workspace, and social impact initiative.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/haNgCTwPoqVuUnu58"
          }
        ]
      },
      {
        "name": "Dinevo",
        "desc": "Hidden rooftop café with budget-friendly meals.\n\nOffers DIY bowls, wraps, and desserts.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/7Upz4fyPN9LQzayq6"
          }
        ]
      },
      {
        "name": "Southwest Coffee Roasters",
        "desc": "A minimal and peaceful café in Nungambakkam, perfect for enjoying thoughtfully sourced, high-quality brews.\n\nKnown for its clean aesthetic, specialty coffee, and a calm, focused atmosphere.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://share.google/fsxUIH69XHSTdosXI"
          }
        ]
      },
      {
        "name": "Coffea Chennai",
        "desc": "A simple and welcoming café in Nungambakkam, perfect for everyday meetups over good coffee and light bites.\n\nKnown for its relaxed setting, easygoing vibe, and consistently good brews.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://share.google/gswsrgFOeI9Bfhtz8"
          }
        ]
      },
      {
        "name": "The Perch",
        "desc": "A cozy, pet-friendly café in T. Nagar, perfect for slow, relaxed moments over good food and coffee.\n\nKnown for its calm atmosphere, all-day breakfast, and thoughtfully crafted brews.",
        "locations": [
          {
            "name": "T. Nagar",
            "link": "https://share.google/GlTZYz5kb6ZjZ60bN"
          }
        ]
      },
      {
        "name": "Moffee",
        "desc": "A calm and aesthetic café in Nungambakkam, perfect for a relaxed break with quality brews and desserts.\n\nKnown for its minimal interiors, peaceful vibe, and simple yet satisfying treats.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://share.google/0wjJPrElxgGyPmZKa"
          }
        ]
      },
      {
        "name": "Glazed & Co",
        "desc": "A trendy dessert café in Chennai, perfect for satisfying sweet cravings and enjoying rich coffee in a relaxed setting.\n\nKnown for its indulgent bakes, aesthetic interiors, and a cozy hangout vibe.",
        "locations": [
          {
            "name": "Raja Annamalaipuram",
            "link": "https://share.google/LaX8CaqiMhVkpSP2Y"
          }
        ]
      },
      {
        "name": "Aarzoo Cafe",
        "desc": "A laid-back café in the heart of Nungambakkam, offering a relaxed dining experience with a menu full of crowd-favourite vegetarian dishes.\n\nKnown for its comforting veg food, calm ambience, and easygoing vibe.",
        "locations": [
          {
            "name": "KNK Road, Nungambakkam",
            "link": "https://share.google/YT8tf68AO6ZtFUJUL"
          }
        ]
      },
      {
        "name": "Cafe XO",
        "desc": "A cozy and stylish café in Nungambakkam, perfect for unwinding, catching up with friends, and enjoying quality coffee with tasty bites.\n\nKnown for its relaxed ambience, good food, and a comfortable space to hang out.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://share.google/ZLNUXGyd038Bntv9E"
          }
        ]
      },
      {
        "name": "Cafe Noci",
        "desc": "A cozy and aesthetic café in Chennai, perfect for unwinding, catching up with friends, and enjoying a relaxed vibe over good coffee.\n\nKnown for its chill ambiance, great coffee, and picture-perfect moments.",
        "locations": [
          {
            "name": "Royapettah",
            "link": "https://share.google/ugBWok4tw2ZrY04AU"
          }
        ]
      },
      {
        "name": "Dabara Coffee",
        "desc": "A no-frills spot that focuses purely on a well-brewed cup of filter coffee. Known for keeping the experience simple, warm, and authentic.",
        "locations": [
          {
            "name": "Ambattur",
            "link": "https://www.google.com/maps/search/Dabara+Coffee"
          }
        ]
      },
      {
        "name": "Coffee Since 1999",
        "desc": "A café that blends comfort, conversation, and carefully brewed coffee. Often chosen for slow mornings and easy catch-ups.\n\nSince 1999",
        "locations": [
          {
            "name": "Thousand Lights",
            "link": "https://www.google.com/maps/search/Coffee+Since+1999"
          }
        ]
      },
      {
        "name": "Vivekananda Coffee",
        "desc": "A long-standing name associated with tradition and consistency. Favoured by those who appreciate time-tested flavours.",
        "locations": [
          {
            "name": "T Nagar",
            "link": "https://maps.app.goo.gl/a6XghhnYVnyg5BsD7"
          },
          {
            "name": "Gopalapuram",
            "link": "https://maps.app.goo.gl/RQU9JoHHpgTAcFEE9"
          }
        ]
      },
      {
        "name": "Vijayarams Coffee",
        "desc": "A place where coffee is treated with seriousness and care. Known for its strong character and loyal following.",
        "locations": [
          {
            "name": "T Nagar",
            "link": "https://maps.app.goo.gl/yMUDuaRmPnUbniPb8"
          },
          {
            "name": "Mylapore",
            "link": "https://maps.app.goo.gl/1YcHzZ2rWb8NFBDVA"
          }
        ]
      },
      {
        "name": "Geetha Cafe",
        "desc": "A bustling café that balances food and coffee with equal importance. Often remembered for its comforting, familiar atmosphere.",
        "locations": [
          {
            "name": "Mylapore",
            "link": "https://maps.app.goo.gl/oTDVK9We9UdjPn8W6"
          },
          {
            "name": "T Nagar",
            "link": "https://maps.app.goo.gl/tGnwtE8ctCTbLBZy7"
          }
        ]
      },
      {
        "name": "Mylai Karpagambal Mess",
        "desc": "An institution that reflects traditional dining culture. The coffee experience here feels deeply rooted and nostalgic.",
        "locations": [
          {
            "name": "Mylapore",
            "link": "https://www.google.com/maps/search/Mylai+Karpagambal+Mess"
          }
        ]
      },
      {
        "name": "The South Indian Coffee House",
        "desc": "A space that celebrates heritage through simple rituals. Ideal for those who enjoy an old-world café experience.",
        "locations": [
          {
            "name": "Mylapore",
            "link": "https://maps.app.goo.gl/w9cXVfvfB3BFCDbG8"
          }
        ]
      },
      {
        "name": "Ramani Coffee",
        "desc": "A quiet coffee stop focused on everyday routines. Known for being reliable and unpretentious.",
        "locations": [
          {
            "name": "Saidapet",
            "link": "https://maps.app.goo.gl/rCH7v3n6AkRBuXru6"
          }
        ]
      },
      {
        "name": "Sri Krishna Coffee House",
        "desc": "A café that values balance in flavour and experience. Often visited by regulars who enjoy familiarity.",
        "locations": [
          {
            "name": "Pallikaranai",
            "link": "https://maps.app.goo.gl/9Ssqzk6mVoy5yqNGA"
          }
        ]
      },
      {
        "name": "Dakshin Coffee Bar",
        "desc": "A traditional bar built around quick service and quality brews. Popular for efficient, flavour-forward coffee breaks.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": ""
          }
        ]
      },
      {
        "name": "Janatha Cafe",
        "desc": "A place that feels woven into daily life. Known for its steady pace and homely appeal.",
        "locations": [
          {
            "name": "West Mambalam",
            "link": ""
          }
        ]
      },
      {
        "name": "Sri Sairam Cafe",
        "desc": "A small café centred around comfort and routine. Often chosen for a peaceful pause in the day.",
        "locations": [
          {
            "name": "Tambaram",
            "link": "https://maps.app.goo.gl/nGycA1CTq1UqeVmR7"
          }
        ]
      },
      {
        "name": "Sundaram Coffee",
        "desc": "A coffee spot that keeps things traditional and focused. Known for its calm, understated presence.",
        "locations": [
          {
            "name": "Mylapore",
            "link": "https://maps.app.goo.gl/kBsxuJf6QV5JxRs3A"
          }
        ]
      },
      {
        "name": "Krishna Cafe",
        "desc": "A heritage café that has stood the test of time. The experience here is rooted in simplicity.",
        "locations": [
          {
            "name": "Madipakkam",
            "link": "https://maps.app.goo.gl/7GA5GtC4WnoxU6q88"
          }
        ]
      },
      {
        "name": "Sangeetha Coffee Bar",
        "desc": "A familiar name for quick coffee stops. Often visited for its straightforward approach.",
        "locations": [
          {
            "name": "Triplicane",
            "link": "https://maps.app.goo.gl/uXNyV6V6voRnbxje9"
          }
        ]
      },
      {
        "name": "Duet Cafe",
        "desc": "Duet Cafe blends great vibes with great flavours, making it an ideal hangout for conversations, casual dates, or catching up with friends. The café offers trendy dishes, a stylish setup, and a welcoming atmosphere for all.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/xYEZaL4Ny4rsNvrT7"
          }
        ]
      },
      {
        "name": "Genz Hangout",
        "desc": "It is a space created to match the tastes of Gen Z, focusing more on vibe, aesthetics, and social experience than traditional dining. These places usually have eye-catching, Instagram-ready interiors, strong digital visibility, easy online ordering, and emphasize values like sustainability and genuineness. They act as modern community spots and are popular for casual meetups, themed events, and pop-ups.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": ""
          }
        ]
      },
      {
        "name": "Drip Dessert Lab",
        "desc": "Offering burgers, shakes, and continental-style food. Another option is Dripzy Kitchen, known for its flavoured chicken and fries with a South Indian twist.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/DnnzoK3PzGH81nY36"
          }
        ]
      },
      {
        "name": "Vandough Café",
        "desc": "Van Dough Cafe offers coffee, pizzas, and Thai dishes with dine-in and delivery. People enjoy the flavours, but service may sometimes be slow.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/PVzmAoLWorsGo48u7"
          }
        ]
      },
      {
        "name": "Coffea",
        "desc": "A charming café perfect for coffee lovers and casual meetups. Serves freshly brewed blends, light bites, and cozy vibes all day long.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/RrEXJsNx9ATsiFmw8"
          }
        ]
      },
      {
        "name": "Bunsk Bites",
        "desc": "A trendy fast-casual eatery serving loaded buns, sliders, and quick bites. Great for those craving a flavorful snack with a modern twist.",
        "locations": [
          {
            "name": "Valasaravakkam",
            "link": "https://maps.app.goo.gl/bZ8pwEgUxvHDbiLu6"
          }
        ]
      },
      {
        "name": "Gourmet Pulp",
        "desc": "A modern dining spot known for its creative fusion dishes and refreshing ambiance. Perfect for food lovers who enjoy bold flavors and elegant plating.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/5ADhJoGrnLDK9ssQ6"
          }
        ]
      },
      {
        "name": "Chamiers Café",
        "desc": "Boutique café with breakfast and retail space",
        "locations": [
          {
            "name": "R.A. Puram",
            "link": "https://maps.app.goo.gl/WLe2hsN3uUji1sXB8"
          }
        ]
      },
      {
        "name": "Writer’s Café",
        "desc": "Cozy space for books, coffee, and conversations",
        "locations": [
          {
            "name": "Gopalapuram",
            "link": "https://maps.app.goo.gl/hWAQBfsNcM6Boyep7"
          },
          {
            "name": "Tharamani",
            "link": "https://maps.app.goo.gl/boE9m7Jjpa7EtReF9"
          },
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/2DgNBvcb7vs9jjh36"
          },
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/FemqQRRvEQH9X1fP8"
          }
        ]
      },
      {
        "name": "The Brew Room",
        "desc": "Artisanal coffee and brunch in a garden setting",
        "locations": [
          {
            "name": "Mylapore",
            "link": "https://maps.app.goo.gl/3wQ2wRM2Rs9u9Tni6"
          }
        ]
      },
      {
        "name": "Ashvita Bistro",
        "desc": "Hidden gem with a homely feel",
        "locations": [
          {
            "name": "R.A. Puram",
            "link": "https://maps.app.goo.gl/PGStCCngBZhgRbDr9"
          }
        ]
      },
      {
        "name": "Gusto Café",
        "desc": "Vegan and health-forward options",
        "locations": [
          {
            "name": "Besant Nagar",
            "link": "#"
          }
        ]
      },
      {
        "name": "Pause Dessert Cart",
        "desc": "Popular dessert pushcart in Chennai, serving burnt cheesecake, milk cake, tiramisu, a must-visit for dessert lovers.",
        "locations": [
          {
            "name": "Anna Nagar East",
            "link": "https://maps.app.goo.gl/sNM4HLoqxJb2e2t98"
          }
        ]
      },
      {
        "name": "Jonah's Bistro",
        "desc": "Cozy bistro offering fresh, flavorful meals, artisanal coffee, light bites, and a relaxed, inviting atmosphere.",
        "locations": [
          {
            "name": "Besant Nagar",
            "link": "https://maps.app.goo.gl/yvbmPBP2bwHBqDNy9"
          }
        ]
      },
      {
        "name": "BTS Bistro",
        "desc": "Charming bistro with a variety of light meals, fresh pastries, coffee, and friendly ambiance.",
        "locations": [
          {
            "name": "Porur",
            "link": "https://maps.app.goo.gl/SqABUiJEfnGQiwdb8"
          }
        ]
      },
      {
        "name": "Lyfe By Soul Garden Bistro",
        "desc": "Organic-inspired bistro offering healthy meals, fresh beverages, and a peaceful, green, cozy dining experience.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/mvJ2aXrFMTC5DXiv5"
          }
        ]
      },
      {
        "name": "Sage & Lavender",
        "desc": "Elegant bistro with artisanal dishes, fresh ingredients, desserts, and a calm, cozy environment.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/AYnZPXWQJZn6bbVA9"
          }
        ]
      },
      {
        "name": "DOU",
        "desc": "A place where elegant decor and efficient service come together, offering refreshing drinks and a relaxing, inviting ambiance.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/siwCa3TyKWrFnz1z5"
          },
          {
            "name": "Nungambakkam ",
            "link": "https://maps.app.goo.gl/rwUv1BqQ3fDNHSgy5"
          }
        ]
      },
      {
        "name": "Eko - Lyee Cafe",
        "desc": "A mindful bistro offering nourishing, plant-forward dishes crafted from wholesome ingredients to rejuvenate both body and spirit. ",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/k8L6WrzeRuMTwvNR7"
          }
        ]
      },
      {
        "name": "Go Native",
        "desc": "A sustainable lifestyle brand blending mindful living with modern style, offering farm-to-table dining experiences and eco-conscious products for a greener, healthier lifestyle",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/HSrzNeTj8MgLz9Di9"
          }
        ]
      },
      {
        "name": "Kup Budan House",
        "desc": "A modern culinary space combining fresh flavors with hand-crafted coffee in a stylish ambiance.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/GXMUfCMAK8ZP6JHBA"
          }
        ]
      },
      {
        "name": "Les Amis",
        "desc": "Exceptional dining and desserts await—enjoy dark chocolate coffee, strawberry galette, waffles, cheesecake, and creamy gelato in a perfect atmosphere.",
        "locations": [
          {
            "name": "RA Puram",
            "link": "https://maps.app.goo.gl/T8FGLgjZzvHfWRcQ8"
          }
        ]
      },
      {
        "name": "Eventide Coffee",
        "desc": "Eventide Coffee is Chennai’s newest minimalist café, serving curated brews in a calm and cozy space.",
        "locations": [
          {
            "name": "Injambakkam",
            "link": "https://maps.app.goo.gl/wm3k2LZyEQxZBJXY7"
          }
        ]
      },
      {
        "name": " Nibble Nest Café",
        "desc": "A cozy café serving wholesome comfort food with a healthy twist, perfect for relaxing and casual dining ",
        "locations": [
          {
            "name": "Saidapet ",
            "link": "https://maps.app.goo.gl/czC1ebEwQ5We6gXp6 "
          }
        ]
      },
      {
        "name": "Sugar Brush",
        "desc": "Sugar Brush Café, located in Nungambakkam, Chennai, is a delightful bakery and dessert spot famous for its variety of cakes, pastries, and freshly baked treats, along with customized orders.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/mCqjJj8q5PE33mGP7"
          }
        ]
      },
      {
        "name": "Porca & Vaca",
        "desc": "Porca & Vaca is a popular restaurant chain in Chennai, India, celebrated for its specialty in pork and beef delicacies. Known for its signature burgers, the eatery has earned a loyal following among meat enthusiasts for its tender, flavorful dishes such as slow-cooked ribs and perfectly grilled steaks.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/VZtjWJU34AfT4Bdv8"
          },
          {
            "name": "Tharamani",
            "link": "https://maps.app.goo.gl/Jzeu6zkzA1sv2GUU6"
          }
        ]
      },
      {
        "name": "Farsi Laban",
        "desc": "Farsi Laban, located in Alwarpet, is a popular café chain celebrated for its Middle Eastern and Egyptian desserts like Kunafa, Baklava, and the signature Cheese Bomb — a true sweet escape for dessert lovers.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/tY2BymptoLS2drty7"
          }
        ]
      },
      {
        "name": "Canvas",
        "desc": "Canvas by Sketch, located in Alwarpet, Chennai, is a premium restaurant offering an eclectic mix of Italian, Chinese, Asian, and Arabic dishes. Known for its elegant interiors and refined atmosphere, it’s a go-to destination for fine dining, casual gatherings, and memorable celebrations.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/6ztgUkbEjmtmSYZE9"
          }
        ]
      },
      {
        "name": "Same Same But Different",
        "desc": "A trendy Thai restaurant blending authentic flavors with modern creativity, offering dishes inspired by various regions of Thailand in a chic, relaxed setting.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/mMQchEWMjZqXzQsV6"
          }
        ]
      }
    ]
  },
  {
    "category": "Beachside & Rooftop Dining",
    "categoryParaGraph": "",
    "places": [
      {
        "name": "IGNNA Cocktail Bar & Rooftop Restaurant",
        "desc": "IGNNA refreshed its concept in May 2026, evolving into an elevated cocktail-led rooftop destination in Chennai.\n\nLocated at 58 Sterling Road, Nungambakkam, the rooftop blends Moroccan and Mediterranean-inspired décor with open-air golden-hour views.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/6k8vnNRJn2v4bKBs5"
          }
        ]
      },
      {
        "name": "Café La Mirajh",
        "desc": "Café La Mirajh is a stylish rooftop café in Anna Nagar offering panoramic city views and a relaxed ambience.\n\nFeaturing gaming zones, free Wi-Fi, and comfortable seating, it's an ideal destination for casual meetups, work sessions, and evening outings.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/74w32bFsscJBKMsy5"
          }
        ]
      },
      {
        "name": "Samra Bar, Kitchen-Skydeck",
        "desc": "Samra Bar, Kitchen-Skydeck launched on June 20, 2026, introducing a premium dining and nightlife experience in Anna Nagar, Chennai.\n\nThe venue features an elevated skydeck ambience and hosted exclusive soft-launch sessions before its official opening weekend, focusing on upscale dining and nightlife experiences.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/Cqpyk62uEdLUKkAA6"
          }
        ]
      },
      {
        "name": "Darya Restaurant",
        "desc": "Darya Restaurant opened on June 1, 2026, in Akkarai, Chennai, bringing a beachfront dining experience from the start of the month.\n\nIt offers a wide selection of Indian, seafood, and international dishes in a relaxed coastal setting, with table reservations available through EazyDiner.",
        "locations": [
          {
            "name": "Akkarai",
            "link": "https://maps.app.goo.gl/FrPuENLZg1dkH1uU7"
          }
        ]
      },
      {
        "name": "China XO",
        "desc": "A premium restaurant at The Leela Palace offering authentic Cantonese and Sichuan cuisine with stunning sea views.\n\nFamous for its elegant interiors, interactive dim sum kitchen, and signature Peking duck.",
        "locations": [
          {
            "name": "Raja Annamalaipuram",
            "link": "https://maps.app.goo.gl/52jMu3dETPfyDjft7"
          }
        ]
      },
      {
        "name": "11 Reserve",
        "desc": "An upscale lounge with a classy vibe, known for its crafted drinks and gourmet menu. A perfect mix of sophistication and comfort.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/XYt9eXHKsNv1Atxj7"
          }
        ]
      },
      {
        "name": "Flamingo",
        "desc": "Vibrant, lively, and full of tropical charm, Flamingo serves colorful cocktails and global bites. A great spot for brunches or fun nights out.",
        "locations": [
          {
            "name": "Chromepet",
            "link": "https://maps.app.goo.gl/xhejXkE8hDTMni2i6"
          }
        ]
      },
      {
        "name": "After Hours Rooftop",
        "desc": "A chic rooftop lounge offering city views, signature cocktails, and soulful music. Ideal for late-night gatherings and relaxed evenings under the stars.",
        "locations": [
          {
            "name": "T Nagar",
            "link": "https://maps.app.goo.gl/ngJZq2mGih84kfqV6"
          }
        ]
      },
      {
        "name": "Upper Deck (Vivanta Fisherman’s Cove)",
        "desc": "Coastal fine dining by the sea",
        "locations": [
          {
            "name": "Covelong",
            "link": "https://maps.app.goo.gl/rCUBBFp27nLfMgmq8"
          }
        ]
      },
      {
        "name": "Bay View (Taj Fisherman’s Cove)",
        "desc": "Romantic oceanfront seafood experience",
        "locations": [
          {
            "name": "Covelong",
            "link": "https://maps.app.goo.gl/1i4VYDVD8eVfNWcq5"
          }
        ]
      },
      {
        "name": "KooX – Rooftop Asian Grill",
        "desc": "Luxe rooftop dining at Novotel",
        "locations": [
          {
            "name": "Nandanam",
            "link": "https://maps.app.goo.gl/5tcTDKHj6jT3D7qG7"
          }
        ]
      },
      {
        "name": "Skyloft (Feathers Hotel)",
        "desc": "Panoramic views with curated menus",
        "locations": [
          {
            "name": "Manapakkam",
            "link": "https://g.co/kgs/VYfqoKe"
          }
        ]
      },
      {
        "name": "BOATS (Besant Nagar)",
        "desc": "Chill beachside bistro and bar",
        "locations": [
          {
            "name": "Besant Nagar",
            "link": "https://g.co/kgs/weswdVA"
          },
          {
            "name": "Velachery",
            "link": "https://maps.app.goo.gl/RV4U36tph86NLkaN9"
          }
        ]
      },
      {
        "name": "Crust & Co",
        "desc": "Popular beachside restaurant in Chennai, serving artisanal cakes, desserts, and light meals in a cozy ambiance.",
        "locations": [
          {
            "name": "Neelankarai ",
            "link": "https://maps.app.goo.gl/4YVqCdzVsnMia73V8"
          }
        ]
      }
    ]
  },
  {
    "category": "South Indian Classics",
    "categoryParaGraph": "",
    "places": [
      {
        "name": "Old Madras Military Mess",
        "desc": "Old Madras Military Mess in Anna Nagar brings traditional Madras-style military mess flavours to a modern dining space, serving favourites like mutton paya, chicken biryani and kothu parotta. Opened on October 1, 2026, it is backed by the team behind Cream Story.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": ""
          }
        ]
      },
      {
        "name": "Dhe Puttu",
        "desc": "Dhe Puttu is a popular Kerala cuisine restaurant chain that opened a new branch on October 1, 2026, officially inaugurated by actor Dileep.\n\nLocated at 42/36, Venkatesa Nagar 1st Street, near Rajarajeshwari Temple, Anna Nagar, the restaurant offers Kerala-style dishes in a welcoming dining setting, focusing on authentic Keralan flavours and traditional Kerala cuisine.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/7C9JoLoBU2s7E5vD9"
          }
        ]
      },
      {
        "name": "Upavihar",
        "desc": "It is a popular vegetarian restaurant serving authentic Udupi and South Indian favourites, along with filter coffee, chaats, and select Chinese dishes. With multiple outlets across Chennai, it offers a comforting dining experience with traditional flavours.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/jNBsyX3T2xFxdmLe6"
          },
          {
            "name": "Egmore",
            "link": "https://maps.app.goo.gl/YXw37294iTQ7sTt2A"
          },
          {
            "name": "Kovilambakkam",
            "link": "https://maps.app.goo.gl/oyxtnkw3z4w2b3Uq9"
          },
          {
            "name": "Navalur",
            "link": "https://maps.app.goo.gl/uokaHnn2V1eKNLRQ6"
          }
        ]
      },
      {
        "name": "Sangeetha Veg Restaurant",
        "desc": "Sangeetha Veg Restaurant, established in 1985, is a popular vegetarian restaurant chain in Chennai, known for South Indian dishes, sweets, and savouries. Its new Thoraipakkam OMR outlet opened on September 28, 2026, with a special 50% off dine-in offer on all food items from September 28 to 30, 2026.",
        "locations": [
          {
            "name": "Thoraipakkam, OMR",
            "link": "https://maps.app.goo.gl/WkRvNEr4Ho6kRWtbA"
          }
        ]
      },
      {
        "name": "Keerthana Restaurant",
        "desc": "Keerthana Restaurant in Thoraipakkam, Chennai, officially opened its doors on August 30, 2026. The restaurant serves authentic Andhra cuisine, including unlimited non-vegetarian meals and Hyderabadi Dum Biryani.",
        "locations": [
          {
            "name": "Thoraipakkam",
            "link": "https://maps.app.goo.gl/hwNSxmvhw585efGn9"
          }
        ]
      },
      {
        "name": "Madurai & Chettinad Mess",
        "desc": "The Thoraipakkam branch of Madurai & Chettinad Mess opened on June 25, 2026, serving authentic Madurai and Chettinad non-vegetarian cuisine.\n\nIt offers flavorful biryanis, traditional gravies, and a warm, family-friendly mess-style dining experience focused on regional South Indian flavors.",
        "locations": [
          {
            "name": "Thoraipakkam",
            "link": "https://maps.app.goo.gl/anxmFvdnvoH7WTmi8"
          }
        ]
      },
      {
        "name": "Malaikottai Military Mess",
        "desc": "Malaikottai Military Mess is a newly opened restaurant in ECR, Chennai, serving authentic Tamil Nadu and Madurai-style non-vegetarian cuisine.\n\nKnown for traditional military-style recipes and flavour-packed dishes like Military Poricha Kozhi, Nagore Pottalam Sooru, Sora Puttu, and Nandu Masala.",
        "locations": [
          {
            "name": "Egattur",
            "link": "https://maps.app.goo.gl/"
          }
        ]
      },
      {
        "name": "Cookgramam",
        "desc": "Organic vegetarian restaurant serving traditional Tamil cuisine.\n\nFarm-to-table concept with millet-based dishes.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/c2VeAnt6Xkayuj3a6"
          }
        ]
      },
      {
        "name": "Daily Innings Kafe",
        "desc": "It is the city’s first cricket-themed pure-veg café, where customers are endearingly called “Dinklings”, inspired by their mascot, Captain Dink. The menu offers budget-friendly vegetarian comfort food, featuring items like the Korean Paneer Sandwich, Nashville Paneer Burger, and unique in-house desserts such as Guava with Chilli Ice Cream.",
        "locations": [
          {
            "name": "T. Nagar",
            "link": "https://maps.app.goo.gl/6RSUopyWX8919wJH7"
          }
        ]
      },
      {
        "name": "Visesham",
        "desc": "Visesham Restaurant offers delicious South Indian meals with homely taste and fresh ingredients.\n\nKnown for its simple, comforting dishes and friendly service.",
        "locations": [
          {
            "name": "Nandanam",
            "link": "https://maps.app.goo.gl/KEam6a7pCYfEEBBv6"
          }
        ]
      },
      {
        "name": "Ratna Café",
        "desc": "Iconic sambar idli\n\nRatna Café is known for its piping hot sambar generously poured over soft idlis.",
        "locations": [
          {
            "name": "Triplicane",
            "link": "https://maps.app.goo.gl/jsKFfhTUAN2PStpe6"
          },
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/8Z4uxB6LtDsRXsw59"
          },
          {
            "name": "Mylapore",
            "link": "https://maps.app.goo.gl/BSX5Keo8yVGYpYrt9"
          },
          {
            "name": "Kilpauk",
            "link": "https://maps.app.goo.gl/G9RoTXizjG8xDnGx8"
          }
        ]
      },
      {
        "name": "Murugan Idli Shop",
        "desc": "Famous for soft idlis and podi dosas",
        "locations": [
          {
            "name": "Velachery",
            "link": "https://maps.app.goo.gl/ZcNSxB2Gq5t7rUfH9"
          },
          {
            "name": "Besant Nagar",
            "link": "https://maps.app.goo.gl/SztqnP2ProHiX18cA"
          },
          {
            "name": "T. Nagar",
            "link": "https://maps.app.goo.gl/fbEXawSoEeBrsrrU8"
          },
          {
            "name": "West Mambalam",
            "link": "https://maps.app.goo.gl/UxaLQwHeJ26cRDZV9"
          },
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/XLj5mhfewyWSwgZq8"
          },
          {
            "name": "Nanganallur",
            "link": "https://maps.app.goo.gl/tTceYi9AzKxuwXi6A"
          },
          {
            "name": "Parry's Corner",
            "link": "https://maps.app.goo.gl/UPUE7ZCksxFmHhC39"
          },
          {
            "name": "Porur",
            "link": "https://maps.app.goo.gl/xiRbzP8hhJwd7YVN9"
          },
          {
            "name": "Mogappair West",
            "link": "https://maps.app.goo.gl/cgUtQis892wwcxoQA"
          },
          {
            "name": "Mylapore",
            "link": "https://maps.app.goo.gl/oTk7N4rreywFFCMYA"
          },
          {
            "name": "Meenambakkam",
            "link": "https://maps.app.goo.gl/dkT3AC6Hg6kNmuMH9"
          }
        ]
      },
      {
        "name": "Sangeetha Veg Restaurant",
        "desc": "A family favorite across multiple locations",
        "locations": [
          {
            "name": "R.A. Puram",
            "link": "https://maps.app.goo.gl/3PzDKHPM1VeUuYxb9"
          },
          {
            "name": "Ramapuram",
            "link": "https://maps.app.goo.gl/SfFrqcBsUkwmMNF36"
          },
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/5MhUqZRtxRYoVzTx6"
          },
          {
            "name": "T. Nagar",
            "link": "https://maps.app.goo.gl/swGCkCfxB7DfkG8x6"
          },
          {
            "name": "Mandavelipakkam",
            "link": "https://maps.app.goo.gl/ESVGQ8NxLHkQ4LWL9"
          },
          {
            "name": "Thousand Lights",
            "link": "https://maps.app.goo.gl/W9qU5Bk912GADzgL8"
          },
          {
            "name": "Egmore",
            "link": "https://maps.app.goo.gl/PU3EGFHeaE3Ra1qV8"
          },
          {
            "name": "Koyambedu",
            "link": "https://maps.app.goo.gl/hDmWq3r5UoWmdCAw7"
          },
          {
            "name": "Parry's Corner",
            "link": "https://maps.app.goo.gl/hxybAHf6oBGBWiSS9"
          },
          {
            "name": "Jafferkhanpet",
            "link": "https://maps.app.goo.gl/BLpPFp1xqVQSbL4L6"
          },
          {
            "name": "Kovilambakkam",
            "link": "https://maps.app.goo.gl/hVNttJ4vo5GR3s976"
          },
          {
            "name": "Medavakkam",
            "link": "https://maps.app.goo.gl/gZWwtr4Qq7BCvRqZA"
          },
          {
            "name": "Perungalathur",
            "link": "https://maps.app.goo.gl/tVfzqaFWv5SRufBR7"
          },
          {
            "name": "Urapakkam",
            "link": "https://maps.app.goo.gl/n2voRkVJpiztAycs5"
          },
          {
            "name": "Guindy",
            "link": "https://maps.app.goo.gl/tLDiENXoHsorAf1n7"
          },
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/PevsqiXgXagwAuxf6"
          },
          {
            "name": "Thirumazhisai",
            "link": "https://maps.app.goo.gl/NBNVnGsYJf3HqtRR9"
          },
          {
            "name": "Kattupakkam",
            "link": "https://maps.app.goo.gl/poWyUf64f4kvkjwh8"
          }
        ]
      },
      {
        "name": "Rayar’s Mess",
        "desc": "Hole-in-the-wall tiffin spot",
        "locations": [
          {
            "name": "Mylapore",
            "link": "https://maps.app.goo.gl/E4UbeoFDMSWYTyQj8"
          }
        ]
      },
      {
        "name": "ID (Sathyam Cinemas & Phoenix Mall)",
        "desc": "Contemporary take on classic tiffin",
        "locations": [
          {
            "name": "Royapettah",
            "link": "https://maps.app.goo.gl/H87AGauj5oT5rtpF9"
          },
          {
            "name": "Vadapalani",
            "link": "https://maps.app.goo.gl/2kUsHrXR9R35k3KU7"
          },
          {
            "name": "Kilpauk ",
            "link": "https://maps.app.goo.gl/tdoWidZqKV67FUzJA"
          }
        ]
      },
      {
        "name": "Asaivam - house of delicacies",
        "desc": "It offers a wide mix of South Indian, biryani, and Chinese dishes with dine-in, delivery, and takeaway options.",
        "locations": [
          {
            "name": "Ekkaduthangal ",
            "link": "https://maps.app.goo.gl/xFjpKZwo3y5GdBRn8"
          }
        ]
      },
      {
        "name": "Parambriyum ",
        "desc": " Parambriyum is known for authentic South Indian and multi-cuisine dishes crafted with traditional recipes. It blends rich flavors with elegant ambience to offer a memorable dining experience.",
        "locations": [
          {
            "name": "Anna Nagar East ",
            "link": " https://maps.app.goo.gl/FtV5rRwZ9LPy711j6"
          }
        ]
      }
    ]
  },
  {
    "category": "North Indian & Multi-cuisine",
    "categoryParaGraph": "",
    "places": [
      {
        "name": "Firo",
        "desc": "Firo is a contemporary Indian restaurant and cocktail bar in Chennai, launched in 2025.\n\nThe dining space occupies the former Velveteen Rabbit premises and offers a modern take on Indian cuisine.",
        "locations": [
          {
            "name": "Raja Annamalaipuram",
            "link": "https://maps.app.goo.gl/j3iZtD8QdRswghHb6"
          }
        ]
      },
      {
        "name": "Parva",
        "desc": "Parva opened in Chennai in late May 2026 with the theme 'Celebrating India’s Kitchens,' bringing together culinary traditions from 23 Indian states.\n\nLocated on ECR, Panaiyur, the restaurant is led by Chef & Managing Partner Arupam Baidya and serves dishes like Bafauri, Fish Kabiraji, Chakhao Kheer, and Kanji Wada.",
        "locations": [
          {
            "name": "Panaiyur",
            "link": "https://maps.app.goo.gl/DhfvqVG6Q5ZWG6Nr6"
          }
        ]
      },
      {
        "name": "Ritvah",
        "desc": "Ritvah opened at ITC Grand Chola, Chennai, offering premium Indian mithai and savouries with a modern interpretation of traditional flavours.\n\nLocated beside Peshawri on the lobby level, it is open daily from 11 AM to midnight and features specialties like Boondi Kalakand Roll, Almond Jowar Laddoo, Paanch Beej Laddoo, saffron nuts, Peri Peri Cashews, and Togarashi Almonds.",
        "locations": [
          {
            "name": "Guindy",
            "link": "https://maps.app.goo.gl/xtyvCJ8tYBCMh8fh8"
          }
        ]
      },
      {
        "name": "BB Lunch Club",
        "desc": "BB Lunch Club at Bombay Brasserie launched a special weekday lunch experience across Chennai and other major Indian cities.\n\nThe experience includes the Bombay Plate, regional small plates, hearty mains, dessert, and optional Pauwa cocktails.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/5JnVXefWPeddswy48"
          },
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/KVPxkpkvzcRGbfpDA"
          }
        ]
      },
      {
        "name": "Rewind by Radio Room",
        "desc": "Rewind by Radio Room is a retro-themed cocktail lounge on KNK Road, Nungambakkam.\n\nBlending vintage charm with handcrafted cocktails, flavourful bar bites, and lively music, it's a popular destination for relaxed evenings and nightlife.",
        "locations": [
          {
            "name": "KNK Road",
            "link": "https://maps.app.goo.gl/s2nJGfj3oDURJCV48"
          }
        ]
      },
      {
        "name": "Al Moon Multicuisine Restaurant",
        "desc": "Al Moon Multicuisine Restaurant opened in Pallavaram on June 4, 2026, introducing a mix of Indian, Chinese, and Arabian cuisines.\n\nIt featured a special Buy 1 Get 1 Free biryani offer during its first four days and focuses on family-friendly casual dining with a diverse menu.",
        "locations": [
          {
            "name": "Pallavaram",
            "link": "https://maps.app.goo.gl/MDBaKYGs9kE1ML4L7"
          }
        ]
      },
      {
        "name": "Bhavyam Veg",
        "desc": "Bhavyam Veg launched its Mount Road and Anna Nagar outlets on June 18, expanding its presence in Chennai as a pure vegetarian restaurant.\n\nIt serves a wide selection of South Indian, North Indian, and Oriental dishes, offering both dine-in and online ordering options.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/tMcfkYtMZ2ygCmbx8"
          }
        ]
      },
      {
        "name": "Madras Military Kitchen",
        "desc": "Madras Military Kitchen is a newly opened multi-cuisine restaurant in Nungambakkam, Chennai.\n\nThe menu features South Indian non-veg specials, North Indian dishes, Chinese favourites, burgers, pizzas, and café-style snacks.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/jP9ysBzu2ayV6x51A"
          }
        ]
      },
      {
        "name": "Punjab Grill",
        "desc": "Punjab Grill reopened in 2026 at Phoenix Marketcity, Chennai, now on the first floor with a refreshed, modern ambiance.\n\nIt continues to serve its signature North Indian dishes like Rawalpindi Chole and Mutton Boti in a more refined setting with an elevated dining experience.",
        "locations": [
          {
            "name": "Velachery",
            "link": "https://maps.app.goo.gl/paXTiFQBJkRXBbPa9"
          }
        ]
      },
      {
        "name": "Poppadum",
        "desc": "A pure-veg restaurant serving flavorful and creatively crafted dishes.\n\nOffers a delicious twist on classic favorites, making every meal feel special.",
        "locations": [
          {
            "name": "Kilpauk",
            "link": "https://maps.app.goo.gl/VPRgeuCoStWgTSZF9"
          }
        ]
      },
      {
        "name": "The New Punjab Club",
        "desc": "Premium North West Frontier cuisine restaurant.\n\nKnown for Raan-e-Nishat and elegant colonial ambiance.",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/rCgTf8snRv3hk6gY6"
          }
        ]
      },
      {
        "name": "Olive Greenz Multicuisine Restaurant",
        "desc": "New multi-cuisine restaurant with Indian, Asian, and Italian dishes.\n\nModern dining experience in T Nagar.",
        "locations": [
          {
            "name": "T Nagar",
            "link": "https://maps.app.goo.gl/N7ejcmzUuFFzGX2EA"
          }
        ]
      },
      {
        "name": " Luma Lounge",
        "desc": "Luma Lounge is a stylish restobar in Nungambakkam, Chennai, celebrated for its modern vibe, signature cocktails, and a diverse menu featuring Indian, Continental, and Asian cuisines. The space includes both indoor and outdoor seating, a full bar, dance floor, live sports screenings, and a designated smoking zone. Situated inside the Chotabhai Centre, it also provides attractive offers along with delivery and takeaway services.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": " https://maps.app.goo.gl/uHKJk3bQshaK9Biy8"
          }
        ]
      },
      {
        "name": "Agarwal’s Dessi Khanna",
        "desc": "North Indian and Rajasthani eatery is appreciated for its authentic taste and use of fresh, high-quality ingredients. The place provides comfortable indoor dining, along with vegetarian and Jain-friendly choices. Guests can also opt for home delivery or takeaway, and the restaurant supports multiple payment options like cash, cards, and digital wallets. Must-try dishes include their Rajasthani Thali, ker sangri, and chilli paneer gravy.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/y82K4WXdjtogPjNT7"
          }
        ]
      },
      {
        "name": "Hot n Cool",
        "desc": "Hot n Cool is known for its vibrant taste, clean atmosphere, and friendly service.\n\nA go-to spot for everyday cravings with fresh and flavorful dishes.",
        "locations": [
          {
            "name": "Thousand Lights",
            "link": "https://maps.app.goo.gl/JNzYohGv1w195btKA"
          }
        ]
      },
      {
        "name": "Jolly Indian",
        "desc": "Authentic Indian flavors with a modern twist\n\nFamily-friendly restaurant offering rich curries, fresh breads, spicy starters, and comforting meals made with quality ingredients.",
        "locations": [
          {
            "name": "Alwarpet",
            "link": "https://maps.app.goo.gl/PrXBJjREdPLcYkeX9"
          }
        ]
      },
      {
        "name": "Old Cheese Bar",
        "desc": "A cozy and rustic bar celebrating all things cheese. From artisanal platters to creamy pasta, it’s a haven for cheese enthusiasts.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/A58Hcr3WHk9Rpxre8"
          }
        ]
      },
      {
        "name": "SpiceKlub Chennai",
        "desc": "A creative vegetarian restaurant redefining Indian cuisine with molecular gastronomy. Expect vibrant presentations, bold flavors, and a playful dining experience.",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/EMCLv2PohepGCN3J6"
          }
        ]
      },
      {
        "name": "Annalakshmi",
        "desc": "Upscale vegetarian buffet",
        "locations": [
          {
            "name": "Chetpet",
            "link": "https://maps.app.goo.gl/3GsgzTe4EC5PSuUC7"
          },
          {
            "name": "West Mambalam",
            "link": "https://maps.app.goo.gl/kmgf5aq8WoxM4bZK6"
          },
          {
            "name": "Chetpet",
            "link": "https://maps.app.goo.gl/H9Cxjj4s3pfQMHzu7"
          },
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/4WMFrtTwnqfgcjsF9"
          },
          {
            "name": "West Mambalam",
            "link": "https://maps.app.goo.gl/hPmcAC3dMSTZkxcu9"
          },
          {
            "name": "Thousand Lights",
            "link": "https://maps.app.goo.gl/sv6LoH5F5PJPP6ny6"
          },
          {
            "name": "Teynampet",
            "link": "https://maps.app.goo.gl/SeKh9whnSYTUjzSM6"
          },
          {
            "name": "Chetpet",
            "link": "https://maps.app.goo.gl/9THW5BcrBYd2iVP38"
          },
          {
            "name": "Maduravoyal",
            "link": "https://maps.app.goo.gl/BimPn9GJ3Xj2dxvw7"
          },
          {
            "name": "Park Town",
            "link": "https://maps.app.goo.gl/XHQR1HYFbSMKMkaJ6"
          },
          {
            "name": "Nanganallur",
            "link": "https://maps.app.goo.gl/u3fx1TbJNehHouDF7"
          },
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/jB29gZmSHT4qRX5i8"
          }
        ]
      },
      {
        "name": "Copper Chimney",
        "desc": "Classic North Indian fare",
        "locations": [
          {
            "name": "Gopalapuram",
            "link": "https://maps.app.goo.gl/5Acuf6X7t8DL6f4V9"
          },
          {
            "name": "Velachery",
            "link": "https://maps.app.goo.gl/ZvSt9TVDRvGa3J5C7"
          },
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/9xWupaQWi6cYQsMd8"
          },
          {
            "name": "Kotturpuram",
            "link": "https://maps.app.goo.gl/dW6bShkXJxj1Hn7d9"
          },
          {
            "name": "Meenambakkam",
            "link": "https://maps.app.goo.gl/35x2ovcByXR8MK2k8"
          }
        ]
      },
      {
        "name": "Sigree Global Grill",
        "desc": "Popular for buffets and group dining",
        "locations": [
          {
            "name": "Anna Nagar",
            "link": "https://maps.app.goo.gl/hLifSRKyLYBn7hf29"
          },
          {
            "name": "Teynampet",
            "link": "https://maps.app.goo.gl/eghKUSpRJnoDKKSr9"
          },
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/7B6HYsEZ8RJ3YLBeA"
          },
          {
            "name": "Thoraipakkam",
            "link": "https://maps.app.goo.gl/Q9ePgqW8Z3idoRFx7"
          },
          {
            "name": "Iyyappanthangal",
            "link": "https://maps.app.goo.gl/mFParTngVj2z3YNx6"
          },
          {
            "name": "Semmanjeri",
            "link": "https://maps.app.goo.gl/XEsMHrBSMvXPZhr98"
          }
        ]
      },
      {
        "name": "Pind",
        "desc": "Punjabi comfort food",
        "locations": [
          {
            "name": "Semmenchery",
            "link": "https://maps.app.goo.gl/zgKxrGNkWrSDAXg66"
          }
        ]
      },
      {
        "name": "Bombay Brasserie",
        "desc": "Indian fusion in a chic setting",
        "locations": [
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/Hprz1DZyT8mckU6d7"
          },
          {
            "name": "Adyar",
            "link": "https://maps.app.goo.gl/e2bXFuw9MXa9rx6s6"
          }
        ]
      },
      {
        "name": "Vintage Madras Restaurant",
        "desc": "Savor North & South Indian cuisines served on a mini moving metro in a nostalgic, fun-themed setting.",
        "locations": [
          {
            "name": "Ashok Nagar",
            "link": "https://maps.app.goo.gl/zqNDjxbf6e4nYkp1A"
          }
        ]
      },
      {
        "name": "Delhi Highway",
        "desc": "A vegetarian dining spot celebrated for authentic North Indian flavors and creative fusion dishes. It offers rich cuisine in an ambiance that blends rustic charm with refined elegance.",
        "locations": [
          {
            "name": "Besant Nagar",
            "link": "https://maps.app.goo.gl/MaJhMo14rjo2JBAT8"
          },
          {
            "name": "Nungambakkam",
            "link": "https://maps.app.goo.gl/jVjKQ9LBqyRxDagf9 "
          },
          {
            "name": "Sholinganallur",
            "link": "https://maps.app.goo.gl/dSbCq1wEwzd57gmXA"
          }
        ]
      }
    ]
  }
]
