export const siteData = {
  businessName: 'The Breadsmith',
  tagline: 'Handmade bread, pastries, and seasonal bakes from a growing local microbakery.',
  announcement:
    'Weekly drops land on Instagram first. Pre-orders open midweek for weekend collections.',
  hero: {
    title: 'Artisan Sourdough',
    secondaryCta: 'Order Here',
    // stats: [
    //   { label: 'Hero media', value: 'Photo or video ready' },
    //   { label: 'Menu style', value: 'Cut-out product cards' },
    //   { label: 'Story angle', value: 'Founder-led and local' },
    // ]
  },
  bakesIntro: {
    titleLineOne: 'Microbakery',
    titleLineTwo: 'in Tunbridge Wells',
    description:
      'Artisan sourdough bread and pastries, baked and delivered straight to your door across Tunbridge Wells.\nAlso supplied to local shops and restaurants.',
    hoursLabel: 'Baking hours',
    hours: 'Wednesday - Saturday',
    closedNote: '',
    cta: 'Where to Find',
  },
  homeHighlights: [
    {
      title: 'Built for people who discover you on Instagram',
      description:
        'The homepage carries the atmosphere, then quickly routes people into menu, story, orders, and contact without making them hunt.',
    },
    {
      title: 'A menu that can grow with the business',
      description:
        'Product cards are structured for transparent PNG cut-outs later, with expandable details for contents and allergens.',
    },
    {
      title: 'Story and credibility in the same place',
      description:
        'Founder imagery, awards, stockist mentions, and press references can sit together in a way social media cannot hold cleanly.',
    },
  ],
  featuredProducts: [
    {
      name: 'Country Sourdough',
      price: '£5.80',
      description: 'Crackling crust, open crumb, long fermentation.',
      contents: 'Organic white flour, wholegrain flour, water, sea salt.',
      allergens: 'Gluten',
      note: 'Core weekly loaf.',
      art: 'loaf',
    },
    {
      name: 'Pain au Chocolat',
      price: '£3.90',
      description: 'Laminated pastry with dark chocolate and deep colour.',
      contents: 'Flour, butter, milk, yeast, sugar, dark chocolate, salt.',
      allergens: 'Gluten, milk, egg, soy',
      note: 'Weekend favourite.',
      art: 'pastry',
    },
    {
      name: 'Seasonal Tart',
      price: '£24.00',
      description: 'Designed to echo the cut-out tart references from the brief.',
      contents: 'Sweet pastry shell, custard or seasonal filling.',
      allergens: 'Gluten, milk, egg, nuts depending on topping',
      note: 'Good candidate for transparent product photography.',
      art: 'tart',
    },
    {
      name: 'Morning Bun',
      price: '£3.40',
      description: 'Soft layers, citrus sugar, and a glossy finish.',
      contents: 'Flour, butter, sugar, citrus zest, yeast, salt.',
      allergens: 'Gluten, milk, egg',
      note: 'Strong visual product for homepage and menu.',
      art: 'bun',
    },
  ],
  menuIntro:
    'The menu page now follows the product-led references more closely: cleaner spacing, object-style artwork placeholders, and click-to-open details.',
  menuCollections: [
    {
      title: 'Weekly Bread',
      summary: 'Dependable loaves people can plan around.',
      items: [
        {
          name: 'Country Sourdough',
          price: '£5.80',
          description: 'Signature naturally leavened loaf.',
          contents: 'White flour, wholegrain flour, water, sea salt.',
          allergens: 'Gluten',
          notice: 'Available most weeks',
          art: 'loaf',
        },
        {
          name: 'Seeded Rye',
          price: '£6.20',
          description: 'Rye-led loaf with toasted seeds and deeper flavour.',
          contents: 'Rye flour, wheat flour, seeds, water, sea salt.',
          allergens: 'Gluten, sesame',
          notice: 'Best for toast and sandwiches',
          art: 'seeded',
        },
      ],
    },
    {
      title: 'Pastries and Treats',
      summary: 'High-appeal items that work well with cut-out photography.',
      items: [
        {
          name: 'Pain au Chocolat',
          price: '£3.90',
          description: 'Dark chocolate wrapped in crisp laminated layers.',
          contents: 'Flour, butter, milk, sugar, yeast, chocolate.',
          allergens: 'Gluten, milk, egg, soy',
          notice: 'Weekend drop',
          art: 'pastry',
        },
        {
          name: 'Morning Bun',
          price: '£3.40',
          description: 'Sticky citrus bun with a pastry-style finish.',
          contents: 'Flour, butter, sugar, yeast, citrus.',
          allergens: 'Gluten, milk, egg',
          notice: 'Weekend drop',
          art: 'bun',
        },
        {
          name: 'Seasonal Tart',
          price: '£24.00',
          description: 'Designed as the hero product for the cut-out card style.',
          contents: 'Short pastry shell with rotating seasonal filling.',
          allergens: 'Gluten, milk, egg, nuts depending on topping',
          notice: '48 hours notice',
          art: 'tart',
        },
      ],
    },
    {
      title: 'Special Orders',
      summary: 'Larger or custom bakes that need more notice.',
      items: [
        {
          name: 'Focaccia Tray',
          price: 'From £18.00',
          description: 'Olive oil-rich focaccia with rotating toppings.',
          contents: 'Flour, olive oil, water, sea salt, toppings vary.',
          allergens: 'Gluten',
          notice: 'Pre-order only',
          art: 'focaccia',
        },
        {
          name: 'Celebration Bake',
          price: 'Quote on request',
          description: 'Flexible format for larger gatherings or gifting.',
          contents: 'To be confirmed per order.',
          allergens: 'Varies by bake',
          notice: 'Minimum several days notice',
          art: 'celebration',
        },
      ],
    },
  ],
  orders: {
    intro:
      'Orders need to feel simple. This page explains the weekly rhythm first, then points people to the current drop on Instagram while leaving room for a proper order form later.',
    steps: [
      {
        step: '01',
        title: 'Watch for the weekly menu',
        description:
          'Use Instagram for the energy and latest drop, but keep the core ordering rules here so they stay easy to find.',
      },
      {
        step: '02',
        title: 'Send through the order',
        description:
          'For now this can stay manual by DM or email. The structure leaves room for a future order form when volume grows.',
      },
      {
        step: '03',
        title: 'Collect at the agreed time',
        description:
          'State the area, collection window, and notice period clearly so fewer customers need to message for basic logistics.',
      },
    ],
    policies: [
      'Pre-orders typically open midweek for weekend collection.',
      'Celebration or custom bakes should ask for at least 48 hours notice.',
      'Collection area, exact slot, and availability can be updated once confirmed by the client.',
    ],
  },
  whereToFind: {
    title: 'A simple holding page for collection points, markets, and stockists.',
    intro:
      'This page is a basic placeholder for now. It gives the site a dedicated place for collection details and future in-person locations without forcing that information into contact or orders.',
    places: [
      {
        label: 'Bakery',
        title: 'Main collection point',
        description: 'Add the primary bakery address, pickup window, and any parking or arrival notes here.',
      },
      {
        label: 'Markets',
        title: 'Pop-ups and weekly spots',
        description: 'List regular market appearances or seasonal trading locations once those details are confirmed.',
      },
      {
        label: 'Stockists',
        title: 'Partner locations',
        description: 'Use this area for cafes, shops, or other local partners that carry Breadsmith bakes.',
      },
    ],
    note:
      'Once the real addresses and timings are ready, this page can expand into a fuller location guide or map section.',
  },
  faqs: [
    {
      question: 'Why keep Instagram if there is now a website?',
      answer:
        'Instagram stays useful for weekly drops and quick updates. The website becomes the stable home for menu expectations, story, logistics, and credibility.',
    },
    {
      question: 'Can products show allergens and contents without clutter?',
      answer:
        'Yes. The menu cards are set up to expand on click so the first view stays clean while full details remain accessible.',
    },
    {
      question: 'Can the homepage use video later?',
      answer:
        'Yes. The hero layout is intentionally built so a still image placeholder can be swapped for video without redesigning the page.',
    },
  ],
  story: {
    title: 'A local bakery story with room for a real founder image and proper context.',
    intro:
      'The story page should feel personal without becoming rambling. It needs a strong founder image, a short origin story, and enough context to explain why people choose this bakery over a generic bread order.',
    founderNote:
      'Founder portrait added to anchor the story page with a real image rather than a placeholder block.',
    values: [
      {
        title: 'Made slowly',
        description:
          'Long fermentation and deliberate production are part of the point of difference, not hidden backend details.',
      },
      {
        title: 'Built locally',
        description:
          'The client is already doing well in the area. The site should reinforce that local trust and familiarity.',
      },
      {
        title: 'Growing intentionally',
        description:
          'This is the stage where a business benefits from a proper website without losing the personality that made it work in the first place.',
      },
    ],
  },
  awards: [
    'Awards and mentions section ready for real badges, stamps, and press logos.',
    'Use this area for bread awards, publications, market features, or stockist highlights.',
    'The layout works even before the final assets arrive, so the page still feels finished.',
  ],
  instagram: {
    feedUrl: 'https://feeds.behold.so/TDpauHq9nFubhgj0Bo6P',
    username: 'the_bread_smith',
    biography:
      'Artisan Sourdough \nBakery located at Kingdom, Penshurst.    \nOpen Wednesday to Saturday 🌾9AM to 2PM\nFree Home delivery in T Wells area\non Wed & Thurs.',
    profilePictureUrl:
      'https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/161816367_901038580714670_44376127295010165_n.jpg?stp=dst-jpg_s240x240_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ig_cache_key=GC8fpQmuTIhkfTMDAHU17Ufap50AbkULAAAB2402400j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy41NTQuQzMifQ%3D%3D&_nc_ohc=DaWA88Pl1aQQ7kNvwHO761m&_nc_oc=Adreis0MrLJg4cgy0cA12TRSM2GG4bS0phrcDiVqipEvOtzlbp7MrNjJ2zjZORhnalIvlyOTJyGe8j6SJMnvaZGX&_nc_zt=24&_nc_ht=scontent-ord5-2.cdninstagram.com&edm=AP4hL3IEAAAA&_nc_tpa=Q5bMBQK0OB2lJ9JIG_5CPSgtBBL8t6F2tsHrsk3_wnqsT7-YEhGWGn2KC7L9oe1uXVNlSKuJwkuyA6774A&_nc_ct=RQosPBUCFQIAAAA&oh=00_AQXJ3EcV056sxa0rrUTx2Jbdc3rWx_FBBserzSeej-VPEQ&oe=6B1447F5',
    website: 'https://tasteofkentawards.co.uk/awards/kent-bakery-or-confectionery-product-of-the-year',
    followersCount: 2892,
    followsCount: 1545,
    posts: [
      {
        id: '17918574531495564',
        timestamp: '2026-11-04T12:00:13+0000',
        permalink: 'https://www.instagram.com/p/DfUZGsKpiqg/',
        imageUrl:
          'https://hop.behold.pictures/eyJ1IjoiRmR5cUc2N1BwZFo0UkYxYnRaSTlZUEN5Qnp1MSIsImYiOiJURHBhdUhxOW5GdWJoZ2owQm82UCIsInAiOiIxNzkxODU3NDUzMTQ5NTU2NCIsImgiOiJyOHBwdDAifQ.jpg?class=squareMedium',
        caption:
          'The Breadsmith Bakery will be open every Wednesday to Saturday from 9am - 2pm!\n\nLocated @kingdom_pen in the scenic countryside 🍃\n\nSee you there for all your baked goods😊',
      },
      {
        id: '18129115060798675',
        timestamp: '2026-10-28T18:25:45+0000',
        permalink: 'https://www.instagram.com/p/DfDEl0Pl0dh/',
        imageUrl:
          'https://hop.behold.pictures/eyJ1IjoiRmR5cUc2N1BwZFo0UkYxYnRaSTlZUEN5Qnp1MSIsImYiOiJURHBhdUhxOW5GdWJoZ2owQm82UCIsInAiOiIxODEyOTExNTA2MDc5ODY3NSIsImgiOiIxajEzeWwzIn0.jpg?class=squareMedium',
        caption:
          'THE BREADSMITH BAKERY IS OPEN!\n\nThank you to everyone that came by for our test bakes this weekend, we’re so grateful for your support and we look forward to welcoming more of you to the new space!\n\nThe bakery will be open from Wednesday to Saturday and our bakes can still be found stocked at our usual suppliers!\n\nSee you soon,\nSam 😁',
      },
      {
        id: '18019227458939689',
        timestamp: '2026-09-14T11:51:40+0000',
        permalink: 'https://www.instagram.com/p/DdREg_ol7OJ/',
        imageUrl:
          'https://hop.behold.pictures/eyJ1IjoiRmR5cUc2N1BwZFo0UkYxYnRaSTlZUEN5Qnp1MSIsImYiOiJURHBhdUhxOW5GdWJoZ2owQm82UCIsInAiOiIxODAxOTIyNzQ1ODkzOTY4OSIsImgiOiIxNDExOHdxIn0.jpg?class=squareMedium',
        caption:
          'Bakery Coming Soon!!\n\nI’m SO excited to announce that I am moving into an amazing space @kingdom_pen in Penshurst!\n\nI have been looking forward to this next step for a long time - to find somewhere to grow and expand into - and it’s set in the beautiful countryside!\n\nThere’s still a lot to do but I hope to be up and running in around a month’s time and I will keep you updated on progress.\n\nI’m so grateful for your continued support, I can’t wait to get baking and see you all there!\n\nSam😄',
      },
      {
        id: '18018003512700133',
        timestamp: '2026-07-01T04:52:36+0000',
        permalink: 'https://www.instagram.com/p/DaPM8C2l8_U/',
        imageUrl:
          'https://hop.behold.pictures/eyJ1IjoiRmR5cUc2N1BwZFo0UkYxYnRaSTlZUEN5Qnp1MSIsImYiOiJURHBhdUhxOW5GdWJoZ2owQm82UCIsInAiOiIxODAxODAwMzUxMjcwMDEzMyIsImgiOiIxMXE0N25mIn0.jpg?class=squareMedium',
        caption:
          'As of today, I will be supplying @larrattbutcherstw on Chapel Place!\n\nThey’re a great family-run business and you’ll be able to find my bread there every Wednesday-Saturday!\n\nI hope to see you there😊',
      },
      {
        id: '17871343128624418',
        timestamp: '2026-06-27T10:43:40+0000',
        permalink: 'https://www.instagram.com/p/DaFh72kl3su/',
        imageUrl:
          'https://hop.behold.pictures/eyJ1IjoiRmR5cUc2N1BwZFo0UkYxYnRaSTlZUEN5Qnp1MSIsImYiOiJURHBhdUhxOW5GdWJoZ2owQm82UCIsInAiOiIxNzg3MTM0MzEyODYyNDQxOCIsImgiOiIxOWJidDFvIn0.jpg?class=squareMedium',
        caption:
          'This Saturday will be my last day supplying The @silversheep as unfortunately it is saying goodbye on Tuesday. Its such vibrant and unique shop and its presence will be sorely missed at chapel place (however they will be remaining online!)\n\nI would like to thank my mum for being so kind and letting me sell my sourdough bakes in her shop over the past 5 years! And thank you to all the customers for supporting the business week in and week out, it has been great to get to know you all! \n\nThe good news is, you’ll be able to find my bread @larrattbutcherstw in chapel place from next Wednesday 1st of July , so you won’t have to travel far!\n\nThank you again for your continued support. Sam😊',
      },
      {
        id: '17850925482653505',
        timestamp: '2026-02-02T12:56:23+0000',
        permalink: 'https://www.instagram.com/p/DUQZDOUDNEg/',
        imageUrl:
          'https://hop.behold.pictures/eyJ1IjoiRmR5cUc2N1BwZFo0UkYxYnRaSTlZUEN5Qnp1MSIsImYiOiJURHBhdUhxOW5GdWJoZ2owQm82UCIsInAiOiIxNzg1MDkyNTQ4MjY1MzUwNSIsImgiOiI3YXgwNmoifQ.jpg?class=squareMedium',
        caption:
          'Current delivery menu ! \nAll sourdough and made with shipton mill organic flour 🌾\nPlease message me to order (usually delivered warm!)\nThank you \nSam',
      },
    ],
  },
  contact: {
    intro:
      'Keep the contact page simple and direct. A microbakery does not need a heavy form if email, Instagram, and collection info are clear.',
    email: 'hello@thebreadsmithbakery.co.uk',
    instagramHandle: '@thebreadsmithbakery',
    instagramUrl: 'https://www.instagram.com/thebreadsmithbakery/',
    collectionDetails: 'Weekend collection slots from the bakery or an agreed local pickup point.',
    collectionNote:
      'Replace this placeholder with the final collection area, timing, and any delivery details once confirmed.',
  },
}
