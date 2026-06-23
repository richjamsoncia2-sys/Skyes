// ==========================================
// PRODUCT / CREATION DATA
// ==========================================
const creations = [
    // ===== ORIGINAL 9 PRODUCTS ($60 each) =====
    {
        id: 1, name: "Faith Hebrews 11:1 Decorative Plate",
        category: "decorative-plates", categoryLabel: "Decorative Plates",
        price: "60", image: "images/faith-plate1.jpeg", badge: "Bestseller",
        description: "A beautifully designed decorative plate featuring a stunning portrait and the beloved scripture from Hebrews 11:1.",
        verse: '"Faith is the substance of things hoped for, the evidence of things not seen." — Hebrews 11:1',
        type: "Handmade Plate"
    },
    {
        id: 2, name: "Joshua 24:15 Metal Wall Art",
        category: "wall-art", categoryLabel: "Wall Art",
        price: "60", image: "images/wall-art1.jpeg", badge: "Popular",
        description: "A striking metal wall art piece featuring the powerful words of Joshua 24:15.",
        verse: '"As for me and my house, we will serve the Lord." — Joshua 24:15',
        type: "Metal Art"
    },
    {
        id: 3, name: "Blessed Jeremiah 17:7 Decorative Plate",
        category: "decorative-plates", categoryLabel: "Decorative Plates",
        price: "60", image: "images/faith-plate2.jpeg", badge: "New",
        description: "An exquisite decorative plate adorned with floral and butterfly design surrounding Jeremiah 17:7.",
        verse: '"Blessed is the man that trusteth in the Lord." — Jeremiah 17:7',
        type: "Handmade Plate"
    },
    {
        id: 4, name: "Created with a Purpose Plate",
        category: "decorative-plates", categoryLabel: "Decorative Plates",
        price: "60", image: "images/purpose-plate.jpeg", badge: "Inspirational",
        description: "A warm, gold-toned decorative plate bearing the inspiring message 'Created with a Purpose.'",
        verse: '"For I know the plans I have for you, declares the Lord." — Jeremiah 29:11',
        type: "Handmade Plate"
    },
    {
        id: 5, name: "Spend Time With God Wood Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "60", image: "images/wood-plaque.jpeg", badge: "Handcrafted",
        description: "A beautifully carved wooden plaque with the simple yet powerful message 'Spend Time With God.'",
        verse: '"Draw near to God, and He will draw near to you." — James 4:8',
        type: "Wood Plaque"
    },
    {
        id: 6, name: "Faith-Filled Jewelry Collection",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "60", image: "images/hero-banner.jpeg", badge: "Collection",
        description: "Our handcrafted jewelry collection includes cross pendants, faith-inspired earrings, and more.",
        verse: '"For we walk by faith, not by sight." — 2 Corinthians 5:7',
        type: "Jewelry Set"
    },
    {
        id: 7, name: "Golden Tree of Life Sculpture",
        category: "sculptures", categoryLabel: "Sculptures",
        price: "60", image: "images/background.jpeg", badge: "Exclusive",
        description: "A breathtaking handcrafted sculpture featuring a delicate golden tree rising from a crescent vessel.",
        verse: '"He shall be like a tree planted by the rivers of water." — Psalm 1:3',
        type: "Sculpture"
    },
    {
        id: 8, name: "Serenity Pebble Candle Holder",
        category: "candle-holders", categoryLabel: "Candle Holders",
        price: "60", image: "images/candle-holder.jpeg", badge: "New",
        description: "A stunning handmade resin candle holder featuring natural river pebbles encased in crystal-clear resin.",
        verse: '"Thy word is a lamp unto my feet." — Psalm 119:105',
        type: "Candle Holder"
    },
    {
        id: 9, name: "Eternal Bloom Resin Hexagon",
        category: "resin-art", categoryLabel: "Resin Art",
        price: "60", image: "images/resin-flowers.jpeg", badge: "Handcrafted",
        description: "A breathtaking hexagonal resin piece preserving real flowers in crystal-clear resin.",
        verse: '"He hath made every thing beautiful in his time." — Ecclesiastes 3:11',
        type: "Resin Art"
    },

    // ===== SCRIPTURE CARDS =====
    {
        id: 10, name: "With God & Coffee Scripture Card Set",
        category: "scripture-cards", categoryLabel: "Scripture Cards",
        price: "30", image: "images/scripture-cards1.jpeg", badge: "New",
        description: "A beautiful set of two colorful watercolor scripture cards.",
        verse: '"With God all things are possible." — Matthew 19:26',
        type: "Scripture Cards"
    },
    {
        id: 11, name: "With God & Coffee Card Set (Styled)",
        category: "scripture-cards", categoryLabel: "Scripture Cards",
        price: "30", image: "images/scripture-cards1-styled.jpeg", badge: "Popular",
        description: "Our bestselling scripture card set displayed beautifully in a home setting.",
        verse: '"With God all things are possible." — Matthew 19:26',
        type: "Scripture Cards"
    },
    {
        id: 12, name: "The Lord Will Fight For You Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "18", image: "images/earrings-exodus.jpeg", badge: "New",
        description: "Stunning handcrafted wooden earrings featuring 'The Lord Will Fight for You' (Exodus 14:14).",
        verse: '"The Lord shall fight for you, and ye shall hold your peace." — Exodus 14:14',
        type: "Wooden Earrings"
    },
    {
        id: 13, name: "By His Wounds & Love Scripture Cards",
        category: "scripture-cards", categoryLabel: "Scripture Cards",
        price: "30", image: "images/scripture-cards2.jpeg", badge: "Inspirational",
        description: "A meaningful pair of scripture cards featuring 'By His wounds we are healed' and 'Do Everything in Love.'",
        verse: '"By his wounds we are healed." — Isaiah 53:5',
        type: "Scripture Cards"
    },
    {
        id: 14, name: "Healing & Love Card Set (Styled)",
        category: "scripture-cards", categoryLabel: "Scripture Cards",
        price: "30", image: "images/scripture-cards2-styled.jpeg", badge: "Bestseller",
        description: "Our beloved 'By His Wounds' and 'Do Everything in Love' card set displayed in a cozy home setting.",
        verse: '"Do everything in love." — 1 Corinthians 16:14',
        type: "Scripture Cards"
    },
    {
        id: 15, name: "We Love Because He First Loved Us Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "19", image: "images/earrings-1john.jpeg", badge: "Handcrafted",
        description: "Delicate natural wood earrings featuring '1 John 4:19 - We Love Because He First Loved Us.'",
        verse: '"We love him, because he first loved us." — 1 John 4:19',
        type: "Wooden Earrings"
    },
    {
        id: 16, name: "Strength & Dignity Card Trio (Styled)",
        category: "scripture-cards", categoryLabel: "Scripture Cards",
        price: "17", image: "images/scripture-cards3-styled.jpeg", badge: "Featured",
        description: "A stunning trio of inspirational scripture cards beautifully styled with lavender and flowers.",
        verse: '"She is clothed with strength and dignity." — Proverbs 31:25',
        type: "Scripture Cards"
    },
    {
        id: 17, name: "Resin-Sealed Wood Scripture Plaques",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "25", image: "images/resin-cards.jpeg", badge: "Handcrafted",
        description: "Stunning resin-sealed wooden plaques featuring 'The Lord is My Strength and Song.'",
        verse: '"The Lord is my strength and song." — Psalm 118:14',
        type: "Wood Plaque"
    },
    {
        id: 18, name: "I Will Not Be Shaken Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "17", image: "images/earrings-psalm.jpeg", badge: "New",
        description: "Elegant teardrop wooden earrings featuring 'I Will Not Be Shaken' (Psalm 16:6).",
        verse: '"I shall not be moved." — Psalm 16:8',
        type: "Wooden Earrings"
    },
    {
        id: 19, name: "Three-Card Inspirational Collection",
        category: "scripture-cards", categoryLabel: "Scripture Cards",
        price: "28", image: "images/scripture-cards3.jpeg", badge: "Collection",
        description: "A beautiful collection of three inspirational scripture cards.",
        verse: '"Be still, and know that I am God." — Psalm 46:10',
        type: "Scripture Card Set"
    },

    // ===== EARRING COLLECTION =====
    {
        id: 20, name: "I Am The Way Butterfly Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "22", image: "images/earrings-iamtheway.jpeg", badge: "New",
        description: "Stunning handcrafted wood scripture art earrings featuring 'I Am The Way' with a butterfly design.",
        verse: '"I am the way, the truth, and the life." — John 14:6',
        type: "Wooden Earrings"
    },
    {
        id: 21, name: "Faith It Till You Make It Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "18", image: "images/earrings-faithitmake.jpeg", badge: "Popular",
        description: "Beautiful round wooden earrings with the empowering message 'Faith It Till You Make It.'",
        verse: '"Now faith is the substance of things hoped for." — Hebrews 11:1',
        type: "Wooden Earrings"
    },
    {
        id: 22, name: "Don't Be Afraid Just Believe Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "20", image: "images/earrings-believe.jpeg", badge: "Handcrafted",
        description: "Inspirational round wooden earrings featuring 'Don't Be Afraid Just Believe' (Mark 5:36).",
        verse: '"Be not afraid, only believe." — Mark 5:36',
        type: "Wooden Earrings"
    },
    {
        id: 23, name: "Blessed Gold Dripping Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "25", image: "images/earrings-blessed.jpeg", badge: "Exclusive",
        description: "Elegant round wooden earrings featuring the word 'BLESSED' in a stunning gold dripping design.",
        verse: '"Blessed be the God and Father of our Lord Jesus Christ." — Ephesians 1:3',
        type: "Wooden Earrings"
    },
    {
        id: 24, name: "I Run on Coffee and Jesus Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "17", image: "images/earrings-coffeejesus.jpeg", badge: "Fun",
        description: "Charming wooden earrings featuring the popular 'I Run on Coffee and Jesus' design.",
        verse: '"Taste and see that the Lord is good." — Psalm 34:8',
        type: "Wooden Earrings"
    },
    {
        id: 25, name: "God is Good All The Time Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "19", image: "images/earrings-godisgood.jpeg", badge: "Bestseller",
        description: "Beautiful wooden earrings featuring the timeless declaration 'God is Good All The Time.'",
        verse: '"Oh, taste and see that the Lord is good!" — Psalm 34:8',
        type: "Wooden Earrings"
    },
    {
        id: 26, name: "Bless the Lord Oh My Soul Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "21", image: "images/earrings-blesslord.jpeg", badge: "Handmade",
        description: "Elegant natural wood earrings featuring 'Bless the Lord Oh My Soul' (Psalm 103:1).",
        verse: '"Bless the Lord, O my soul." — Psalm 103:1',
        type: "Wooden Earrings"
    },
    {
        id: 27, name: "Faith Makes Things Possible Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "23", image: "images/earrings-faithpossible.jpeg", badge: "Inspirational",
        description: "Powerful wooden earrings featuring 'Faith Does Not Make Things Easy, It Makes Them Possible.'",
        verse: '"If ye have faith as a grain of mustard seed... nothing shall be impossible unto you." — Matthew 17:20',
        type: "Wooden Earrings"
    },
    {
        id: 28, name: "Be A Warrior Not A Worrier Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "18", image: "images/earrings-warrior.jpeg", badge: "Empowering",
        description: "Empowering wooden earrings featuring 'Be A Warrior Not A Worrier.'",
        verse: '"Be strong and of a good courage." — Joshua 1:9',
        type: "Wooden Earrings"
    },
    {
        id: 29, name: "You Are Strong Empowerment Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "24", image: "images/earrings-empowerment.jpeg", badge: "Collection",
        description: "Beautiful empowerment collection earrings featuring 'You Are Strong, Loved, Beautiful, Brave.'",
        verse: '"You are fearfully and wonderfully made." — Psalm 139:14',
        type: "Wooden Earrings"
    },

    // ===== WOOD PLAQUES =====
    {
        id: 30, name: "Bless Her Heart Wooden Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "20", image: "images/earrings-blessheart.jpeg", badge: "New",
        description: "Charming wooden earrings featuring the classic Southern 'Bless Her Heart' design.",
        verse: '"Let the words of my mouth and the meditation of my heart be acceptable in thy sight." — Psalm 19:14',
        type: "Wooden Earrings"
    },
    {
        id: 31, name: "More Faith Less Fear Round Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "28", image: "images/plaque-morefaith.jpeg", badge: "Bestseller",
        description: "A beautiful round wooden hanging plaque with 'More Faith, Less Fear.'",
        verse: '"For God hath not given us the spirit of fear; but of power, and of love." — 2 Timothy 1:7',
        type: "Wood Plaque"
    },
    {
        id: 32, name: "Created with a Purpose Round Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "28", image: "images/plaque-createdpurpose.jpeg", badge: "Inspirational",
        description: "An elegant round wooden plaque with 'Created with a Purpose' beautifully hand-burned into the wood.",
        verse: '"For we are God\'s handiwork, created in Christ Jesus to do good works." — Ephesians 2:10',
        type: "Wood Plaque"
    },
    {
        id: 33, name: "Faith Over Fear Round Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "25", image: "images/plaque-faithoverfear.jpeg", badge: "Popular",
        description: "A stunning round wooden plaque featuring the bold declaration 'Faith Over Fear.'",
        verse: '"When I am afraid, I put my trust in you." — Psalm 56:3',
        type: "Wood Plaque"
    },
    {
        id: 34, name: "Pray About It Round Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "25", image: "images/plaque-prayabout.jpeg", badge: "Handcrafted",
        description: "A gentle reminder wooden plaque with 'Pray About It' and sweet heart details.",
        verse: '"Pray without ceasing." — 1 Thessalonians 5:17',
        type: "Wood Plaque"
    },
    {
        id: 35, name: "Ephesians Wife Hanging Plaque Set",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "30", image: "images/plaque-ephesianswife.jpeg", badge: "Exclusive",
        description: "A unique two-piece hanging wooden plaque set featuring 'Ephesians Wife.'",
        verse: '"Wives, submit yourselves unto your own husbands, as unto the Lord." — Ephesians 5:22',
        type: "Wood Plaque Set"
    },
    {
        id: 36, name: "Created with a Purpose Banner Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "30", image: "images/plaque-purposebanner.jpeg", badge: "Unique",
        description: "A beautiful banner-style two-piece wooden plaque featuring 'Created with a Purpose.'",
        verse: '"For I know the plans I have for you, declares the Lord." — Jeremiah 29:11',
        type: "Wood Plaque Set"
    },
    {
        id: 37, name: "Jesus Saved My Life Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "28", image: "images/plaque-jesussaved.jpeg", badge: "Powerful",
        description: "A powerful round wooden plaque featuring 'JESUS Saved My Life' with a striking cross design.",
        verse: '"For God so loved the world, that he gave his only begotten Son." — John 3:16',
        type: "Wood Plaque"
    },
    {
        id: 38, name: "Seek Peace and Pursue It Oval Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "25", image: "images/plaque-seekpeace.jpeg", badge: "Serene",
        description: "A serene oval-shaped wooden plaque featuring 'Seek Peace and Pursue It' from Psalm 34:14.",
        verse: '"Seek peace, and pursue it." — Psalm 34:14',
        type: "Wood Plaque"
    },
    {
        id: 39, name: "More Faith Less Fear Oval Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "26", image: "images/plaque-morefaith-oval.jpeg", badge: "Featured",
        description: "An elegant oval wooden plaque with 'More Faith, Less Fear' beautifully hand-burned into rich-toned wood.",
        verse: '"Have faith in God." — Mark 11:22',
        type: "Wood Plaque"
    },
    {
        id: 40, name: "Hustle Hard Pray Harder Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "27", image: "images/plaque-hustlehard.jpeg", badge: "Motivational",
        description: "A powerful round wooden plaque featuring 'Hustle Hard, Pray Harder.'",
        verse: '"Whatsoever thy hand findeth to do, do it with thy might." — Ecclesiastes 9:10',
        type: "Wood Plaque"
    },
    {
        id: 41, name: "Coffee Cures, Jesus Saves Oval Plaque",
        category: "wood-plaques", categoryLabel: "Wood Plaques",
        price: "28", image: "images/plaque-coffeecures.jpeg", badge: "Popular",
        description: "A charming oval wooden plaque featuring 'Coffee Cures, Jesus Saves.'",
        verse: '"Come unto me, all ye that labour and are heavy laden, and I will give you rest." — Matthew 11:28',
        type: "Wood Plaque"
    },
    {
        id: 42, name: "Stand With God Statement Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "24", image: "images/earrings-standwithgod.jpeg", badge: "Statement",
        description: "Stunning round statement earrings featuring 'Stand with God in a world against it.'",
        verse: '"For if God be for us, who can be against us?" — Romans 8:31',
        type: "Statement Earrings"
    },
    {
        id: 43, name: "Stand With God Earrings (Modeled)",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "24", image: "images/earrings-standwithgod-modeled.jpeg", badge: "Featured",
        description: "Our beloved Stand With God statement earrings beautifully showcased.",
        verse: '"Be of good courage, and he shall strengthen your heart." — Psalm 31:24',
        type: "Statement Earrings"
    },
    {
        id: 44, name: "I Love The Woman I've Become Earrings",
        category: "jewelry", categoryLabel: "Jewelry",
        price: "26", image: "images/earrings-womanbecome.jpeg", badge: "Empowering",
        description: "Beautiful empowerment earrings featuring 'I Love The Woman I've Become Because I Fought to Become Her.'",
        verse: '"She is clothed with strength and dignity." — Proverbs 31:25',
        type: "Statement Earrings"
    },

    // ===== NEW 10 FRAMED SIGNS ($17 each) =====
    {
        id: 45, name: "Sipped Coffee, Found Grace Framed Sign",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-sippedcoffee.jpeg", badge: "New",
        description: "A charming framed wooden sign featuring 'Sipped Coffee, Found Grace' with beautiful hand-drawn illustrations. Perfect for coffee corners and kitchen counters — small but full of grace.",
        verse: '"My grace is sufficient for thee." — 2 Corinthians 12:9',
        type: "Framed Sign"
    },
    {
        id: 46, name: "She is Far More Precious Than Jewels Sign",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-jewels.jpeg", badge: "Elegant",
        description: "An elegant black-framed sign featuring 'She is far more precious than Jewels' from Proverbs 1:10. A timeless reminder of every woman's worth in God's eyes.",
        verse: '"She is far more precious than jewels." — Proverbs 31:10',
        type: "Framed Sign"
    },
    {
        id: 47, name: "She is Strong Gold Lettering Sign",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-shestrong.jpeg", badge: "Popular",
        description: "A beautiful gray-framed sign with 'She is Strong' in elegant gold lettering, inspired by Proverbs 31:25. Perfect for empowering any space.",
        verse: '"She is clothed with strength and dignity." — Proverbs 31:25',
        type: "Framed Sign"
    },
    {
        id: 48, name: "She is Strong Sign (Styled)",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-shestrong-styled.jpeg", badge: "Featured",
        description: "Our 'She is Strong' framed sign beautifully styled in a serene bedroom setting. The gold lettering brings warmth and inspiration to any room.",
        verse: '"She is clothed with strength and dignity." — Proverbs 31:25',
        type: "Framed Sign"
    },
    {
        id: 49, name: "Believe African Woman Sign (Styled)",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-believe-styled.jpeg", badge: "Empowering",
        description: "A stunning framed sign featuring 'BELIEVE' with a beautiful African woman in prayer, surrounded by flowers and crosses. Styled in a peaceful bedroom setting.",
        verse: '"Be not afraid, only believe." — Mark 5:36',
        type: "Framed Sign"
    },
    {
        id: 50, name: "Believe African Woman Praying Sign",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-believe.jpeg", badge: "Beautiful",
        description: "A beautiful framed sign featuring 'BELIEVE' with an African woman in prayer, adorned with flowers and golden crosses. A powerful reminder to keep believing.",
        verse: '"All things are possible to him that believeth." — Mark 9:23',
        type: "Framed Sign"
    },
    {
        id: 51, name: "Even In The Midst of My Storm Sign (Styled)",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-midststorm-styled.jpeg", badge: "Inspiring",
        description: "A meaningful framed sign featuring 'Even in the Midst of My Storm, I See God Working it Out for Me.' Styled in a calming bedroom space.",
        verse: '"All things work together for good to them that love God." — Romans 8:28',
        type: "Framed Sign"
    },
    {
        id: 52, name: "Even In The Midst of My Storm Sign",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-midststorm.jpeg", badge: "Faith",
        description: "A powerful framed sign with 'Even in the Midst of My Storm, I See God Working it Out for Me' featuring beautiful African woman artwork in a green frame.",
        verse: '"My God will supply every need of yours." — Philippians 4:19',
        type: "Framed Sign"
    },
    {
        id: 53, name: "She is Beautiful, Resilient, Strong Sign",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-beautifulresilient.jpeg", badge: "Empowering",
        description: "An empowering framed sign featuring 'She is Beautiful, Resilient, Strong, Powerful, Worthy, Fearless - Stronger than the storm.' A celebration of every powerful woman.",
        verse: '"She is clothed with strength and dignity, and she laughs without fear of the future." — Proverbs 31:25',
        type: "Framed Sign"
    },
    {
        id: 54, name: "She is Beautiful Sign (Styled)",
        category: "framed-signs", categoryLabel: "Framed Signs",
        price: "17", image: "images/sign-beautifulresilient-styled.jpeg", badge: "Statement",
        description: "Our 'She is Beautiful, Resilient, Strong' framed sign elegantly styled in a modern living room — a perfect statement piece for any empowered woman's home.",
        verse: '"You are fearfully and wonderfully made." — Psalm 139:14',
        type: "Framed Sign"
    }
];

// ==========================================
// SCRIPTURES
// ==========================================
const scriptures = [
    { text: "For He shall give His angels charge over thee, to keep thee in all thy ways.", ref: "Psalm 91:11" },
    { text: "Trust in the Lord with all thine heart; and lean not unto thine own understanding.", ref: "Proverbs 3:5" },
    { text: "I can do all things through Christ which strengtheneth me.", ref: "Philippians 4:13" },
    { text: "The Lord is my shepherd; I shall not want.", ref: "Psalm 23:1" },
    { text: "Be strong and of good courage; do not be afraid, nor be dismayed, for the Lord your God is with you wherever you go.", ref: "Joshua 1:9" },
    { text: "And we know that all things work together for good to them that love God.", ref: "Romans 8:28" },
    { text: "But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles.", ref: "Isaiah 40:31" },
    { text: "For God so loved the world, that He gave His only begotten Son.", ref: "John 3:16" },
    { text: "With God all things are possible.", ref: "Matthew 19:26" },
    { text: "She is clothed with strength and dignity, and she laughs without fear of the future.", ref: "Proverbs 31:25" },
    { text: "Be still, and know that I am God.", ref: "Psalm 46:10" },
    { text: "The Lord shall fight for you, and ye shall hold your peace.", ref: "Exodus 14:14" },
    { text: "I am the way, the truth, and the life: no man cometh unto the Father, but by me.", ref: "John 14:6" },
    { text: "Bless the Lord, O my soul: and all that is within me, bless his holy name.", ref: "Psalm 103:1" },
    { text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.", ref: "2 Timothy 1:7" },
    { text: "Seek peace, and pursue it.", ref: "Psalm 34:14" },
    { text: "If God be for us, who can be against us?", ref: "Romans 8:31" },
    { text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.", ref: "Matthew 11:28" },
    { text: "She is far more precious than jewels.", ref: "Proverbs 31:10" },
    { text: "All things are possible to him that believeth.", ref: "Mark 9:23" }
];

// ==========================================
// GALLERY ITEMS
// ==========================================
const galleryItems = [
    { image: "images/hero-banner.jpeg", title: "Faith-Filled Jewelry", category: "Jewelry", price: "60" },
    { image: "images/sign-beautifulresilient-styled.jpeg", title: "She is Beautiful", category: "Framed Signs", price: "17" },
    { image: "images/plaque-hustlehard.jpeg", title: "Hustle Hard Pray Harder", category: "Wood Plaques", price: "27" },
    { image: "images/sign-believe-styled.jpeg", title: "Believe Sign", category: "Framed Signs", price: "17" },
    { image: "images/earrings-standwithgod.jpeg", title: "Stand With God", category: "Jewelry", price: "24" },
    { image: "images/sign-shestrong-styled.jpeg", title: "She is Strong", category: "Framed Signs", price: "17" },
    { image: "images/plaque-jesussaved.jpeg", title: "Jesus Saved My Life", category: "Wood Plaques", price: "28" },
    { image: "images/sign-midststorm-styled.jpeg", title: "Midst of My Storm", category: "Framed Signs", price: "17" },
    { image: "images/earrings-iamtheway.jpeg", title: "I Am The Way Earrings", category: "Jewelry", price: "22" },
    { image: "images/sign-jewels.jpeg", title: "Precious Than Jewels", category: "Framed Signs", price: "17" },
    { image: "images/plaque-coffeecures.jpeg", title: "Coffee Cures Jesus Saves", category: "Wood Plaques", price: "28" },
    { image: "images/sign-sippedcoffee.jpeg", title: "Sipped Coffee Found Grace", category: "Framed Signs", price: "17" },
    { image: "images/earrings-womanbecome.jpeg", title: "Woman I've Become", category: "Jewelry", price: "26" },
    { image: "images/plaque-morefaith.jpeg", title: "More Faith Less Fear", category: "Wood Plaques", price: "28" },
    { image: "images/scripture-cards1.jpeg", title: "With God & Coffee Cards", category: "Scripture Cards", price: "30" },
    { image: "images/earrings-blessed.jpeg", title: "Blessed Gold Earrings", category: "Jewelry", price: "25" },
    { image: "images/plaque-faithoverfear.jpeg", title: "Faith Over Fear", category: "Wood Plaques", price: "25" },
    { image: "images/earrings-exodus.jpeg", title: "Lord Will Fight Earrings", category: "Jewelry", price: "18" },
    { image: "images/sign-believe.jpeg", title: "Believe", category: "Framed Signs", price: "17" },
    { image: "images/earrings-standwithgod-modeled.jpeg", title: "Stand With God (Modeled)", category: "Jewelry", price: "24" },
    { image: "images/faith-plate1.jpeg", title: "Hebrews 11:1 Plate", category: "Decorative Plates", price: "60" },
    { image: "images/plaque-createdpurpose.jpeg", title: "Created with a Purpose", category: "Wood Plaques", price: "28" },
    { image: "images/earrings-believe.jpeg", title: "Just Believe Earrings", category: "Jewelry", price: "20" },
    { image: "images/scripture-cards2.jpeg", title: "Healing & Love Cards", category: "Scripture Cards", price: "30" },
    { image: "images/sign-shestrong.jpeg", title: "She is Strong", category: "Framed Signs", price: "17" },
    { image: "images/plaque-ephesianswife.jpeg", title: "Ephesians Wife Set", category: "Wood Plaques", price: "30" },
    { image: "images/earrings-empowerment.jpeg", title: "Empowerment Earrings", category: "Jewelry", price: "24" },
    { image: "images/plaque-prayabout.jpeg", title: "Pray About It", category: "Wood Plaques", price: "25" },
    { image: "images/sign-midststorm.jpeg", title: "Midst of My Storm", category: "Framed Signs", price: "17" },
    { image: "images/earrings-1john.jpeg", title: "He First Loved Us", category: "Jewelry", price: "19" },
    { image: "images/wall-art1.jpeg", title: "Joshua 24:15 Wall Art", category: "Wall Art", price: "60" },
    { image: "images/plaque-seekpeace.jpeg", title: "Seek Peace Plaque", category: "Wood Plaques", price: "25" },
    { image: "images/sign-beautifulresilient.jpeg", title: "She is Beautiful", category: "Framed Signs", price: "17" },
    { image: "images/earrings-faithpossible.jpeg", title: "Faith Possible Earrings", category: "Jewelry", price: "23" },
    { image: "images/resin-cards.jpeg", title: "Resin Wood Plaques", category: "Wood Plaques", price: "25" },
    { image: "images/plaque-purposebanner.jpeg", title: "Purpose Banner", category: "Wood Plaques", price: "30" },
    { image: "images/earrings-godisgood.jpeg", title: "God is Good Earrings", category: "Jewelry", price: "19" },
    { image: "images/earrings-psalm.jpeg", title: "Not Be Shaken Earrings", category: "Jewelry", price: "17" },
    { image: "images/earrings-blesslord.jpeg", title: "Bless the Lord Earrings", category: "Jewelry", price: "21" },
    { image: "images/plaque-morefaith-oval.jpeg", title: "More Faith Oval", category: "Wood Plaques", price: "26" },
    { image: "images/faith-plate2.jpeg", title: "Jeremiah 17:7 Plate", category: "Decorative Plates", price: "60" },
    { image: "images/earrings-warrior.jpeg", title: "Warrior Not Worrier", category: "Jewelry", price: "18" },
    { image: "images/scripture-cards3.jpeg", title: "Three-Card Collection", category: "Scripture Cards", price: "28" },
    { image: "images/earrings-coffeejesus.jpeg", title: "Coffee & Jesus Earrings", category: "Jewelry", price: "17" },
    { image: "images/earrings-faithitmake.jpeg", title: "Faith It Till You Make It", category: "Jewelry", price: "18" },
    { image: "images/earrings-blessheart.jpeg", title: "Bless Her Heart", category: "Jewelry", price: "20" },
    { image: "images/purpose-plate.jpeg", title: "Created with a Purpose", category: "Decorative Plates", price: "60" },
    { image: "images/wood-plaque.jpeg", title: "Spend Time With God", category: "Wood Plaques", price: "60" },
    { image: "images/background.jpeg", title: "Golden Tree of Life", category: "Sculptures", price: "60" },
    { image: "images/candle-holder.jpeg", title: "Pebble Candle Holder", category: "Candle Holders", price: "60" },
    { image: "images/resin-flowers.jpeg", title: "Eternal Bloom Hexagon", category: "Resin Art", price: "60" }
];

// ==========================================
// STATE
// ==========================================
let currentFilter = 'all';
let currentScripture = 0;

// ==========================================
// HELPERS
// ==========================================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        $('#loader').classList.add('hidden');
    }, 1500);

    renderProducts();
    renderGallery();
    initScriptures();
    initParticles();
    initEventListeners();
    initScrollReveal();
});

// ==========================================
// RENDER PRODUCTS
// ==========================================
function renderProducts() {
    const grid = $('#productsGrid');
    const filtered = currentFilter === 'all'
        ? creations
        : creations.filter(c => c.category === currentFilter);

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: var(--text-light);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 15px; opacity: 0.4;"></i>
                <h3>No creations found in this category</h3>
                <p>Try selecting another category</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map((item, index) => `
        <div class="product-card reveal" data-id="${item.id}" style="transition-delay: ${index * 0.03}s">
            <span class="card-badge">${item.badge}</span>
            <div class="card-price-badge">$${item.price}</div>
            <div class="card-actions">
                <button class="quick-view-btn" data-id="${item.id}" title="Quick View">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="share-btn" data-id="${item.id}" title="Share">
                    <i class="fas fa-share-alt"></i>
                </button>
            </div>
            <div class="card-image" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="card-info">
                <span class="card-category">${item.categoryLabel}</span>
                <h3>${item.name}</h3>
                <p class="card-verse">${item.verse.split('—')[0].replace(/"/g, '').trim()}</p>
                <div class="card-price-row">
                    <div class="price-tag">
                        <span class="currency">$</span>${item.price}
                    </div>
                    <span class="card-type">
                        <i class="fas fa-hand-holding-heart"></i> ${item.type}
                    </span>
                </div>
                <div class="card-footer">
                    <a href="#contact" class="order-btn" data-id="${item.id}">
                        <i class="fas fa-shopping-bag"></i> Order Now
                    </a>
                </div>
            </div>
        </div>
    `).join('');

    setTimeout(() => initScrollReveal(), 100);
    attachProductListeners();
}

// ==========================================
// RENDER GALLERY
// ==========================================
function renderGallery() {
    const grid = $('#galleryGrid');
    grid.innerHTML = galleryItems.map((item, index) => `
        <div class="gallery-item reveal" style="transition-delay: ${index * 0.02}s">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-overlay">
                <h4>${item.title}</h4>
                <span>${item.category}</span>
                <span class="gallery-price">$${item.price}</span>
            </div>
        </div>
    `).join('');
}

// ==========================================
// SCRIPTURES
// ==========================================
function initScriptures() {
    const dotsContainer = $('#scriptureDots');
    scriptures.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `scripture-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToScripture(i));
        dotsContainer.appendChild(dot);
    });
    updateScripture();

    setInterval(() => {
        goToScripture((currentScripture + 1) % scriptures.length);
    }, 8000);
}

function goToScripture(index) {
    currentScripture = index;
    updateScripture();
}

function updateScripture() {
    const s = scriptures[currentScripture];
    const card = $('#scriptureCard');

    card.style.opacity = '0';
    card.style.transform = 'translateY(15px)';

    setTimeout(() => {
        $('#scriptureText').textContent = `"${s.text}"`;
        $('#scriptureRef').textContent = `— ${s.ref}`;
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 300);

    $$('.scripture-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentScripture);
    });
}

// ==========================================
// PARTICLES
// ==========================================
function initParticles() {
    const container = $('#particles');
    const count = window.innerWidth < 768 ? 15 : 30;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 4 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
        particle.style.animationDelay = (Math.random() * 6) + 's';
        container.appendChild(particle);
    }
}

// ==========================================
// SCROLL REVEAL
// ==========================================
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    $$('.reveal').forEach(el => observer.observe(el));
}

// ==========================================
// PRODUCT MODAL
// ==========================================
function openProductModal(id) {
    const item = creations.find(c => c.id === id);
    if (!item) return;

    $('#modalImage').src = item.image;
    $('#modalImage').alt = item.name;
    $('#modalImageBadge').textContent = item.badge;
    $('#modalCategory').textContent = item.categoryLabel;
    $('#modalTitle').textContent = item.name;
    $('#modalPrice').innerHTML = `<i class="fas fa-tag"></i> $${item.price}`;
    $('#modalDescription').textContent = item.description;
    $('#modalVerse').innerHTML = `<em>${item.verse}</em>`;

    $('#modalInquire').onclick = () => {
        closeModal();
        setTimeout(() => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            const subjectSelect = $('#subject');
            const messageField = $('#message');
            if (subjectSelect) subjectSelect.value = 'order';
            if (messageField) {
                messageField.value = `Hi! I'd like to order the "${item.name}" ($${item.price}). Please let me know how to proceed. Thank you!`;
            }
        }, 400);
    };

    $('#productModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    $('#productModal').classList.remove('active');
    document.body.style.overflow = '';
}

// ==========================================
// TOAST
// ==========================================
function showToast(title, message) {
    const container = $('#toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <div class="toast-message">
            <strong>${title}</strong>
            <span>${message}</span>
        </div>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;
    container.appendChild(toast);

    toast.querySelector('.toast-close').addEventListener('click', () => removeToast(toast));
    setTimeout(() => removeToast(toast), 4000);
}

function removeToast(toast) {
    if (!toast || !toast.parentElement) return;
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
}

// ==========================================
// ATTACH PRODUCT LISTENERS
// ==========================================
function attachProductListeners() {
    $$('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openProductModal(parseInt(btn.dataset.id));
        });
    });

    $$('.card-image').forEach(img => {
        img.addEventListener('click', () => {
            openProductModal(parseInt(img.dataset.id));
        });
    });

    $$('.order-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = parseInt(btn.dataset.id);
            const item = creations.find(c => c.id === id);
            if (item) {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => {
                    const subjectSelect = $('#subject');
                    const messageField = $('#message');
                    if (subjectSelect) subjectSelect.value = 'order';
                    if (messageField) {
                        messageField.value = `Hi! I'd like to order the "${item.name}" ($${item.price}). Please let me know how to proceed. Thank you!`;
                    }
                    showToast('Ready to Order!', `Fill out the form to order: ${item.name}`);
                }, 700);
            }
        });
    });

    $$('.share-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const item = creations.find(c => c.id === parseInt(btn.dataset.id));
            if (navigator.share) {
                navigator.share({
                    title: item.name,
                    text: `Check out "${item.name}" from Skye's Creations! Only $${item.price}`,
                    url: window.location.href
                });
            } else {
                navigator.clipboard.writeText(window.location.href);
                showToast('Link Copied!', 'Share this creation with others');
            }
        });
    });
}

// ==========================================
// EVENT LISTENERS
// ==========================================
function initEventListeners() {
    const hamburger = $('#hamburger');
    const mobileMenu = $('#mobileMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    $$('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    window.addEventListener('scroll', () => {
        const header = $('#header');
        header.classList.toggle('scrolled', window.scrollY > 50);

        const scrollBtn = $('#scrollTop');
        scrollBtn.classList.toggle('visible', window.scrollY > 500);

        updateActiveNavLink();
    });

    $('#scrollTop').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    $$('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            currentFilter = tab.dataset.filter;
            $$('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderProducts();
        });
    });

    $$('[data-filter-link]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.dataset.filterLink;
            currentFilter = filter;
            $$('.filter-tab').forEach(t => {
                t.classList.toggle('active', t.dataset.filter === filter);
            });
            renderProducts();
            document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
        });
    });

    $('#prevScripture').addEventListener('click', () => {
        goToScripture((currentScripture - 1 + scriptures.length) % scriptures.length);
    });

    $('#nextScripture').addEventListener('click', () => {
        goToScripture((currentScripture + 1) % scriptures.length);
    });

    $('#closeModal').addEventListener('click', closeModal);
    $('#productModal').addEventListener('click', (e) => {
        if (e.target === $('#productModal')) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        }
    });

    $('#contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message Sent!', 'Thank you for reaching out. We\'ll get back to you soon!');
        e.target.reset();
    });

    $('#newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Subscribed!', 'You\'ve been added to our mailing list. Stay blessed!');
        e.target.reset();
    });

    $$('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ==========================================
// ACTIVE NAV LINK
// ==========================================
function updateActiveNavLink() {
    const sections = $$('section[id]');
    let current = '';

    sections.forEach(section => {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });

    $$('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}