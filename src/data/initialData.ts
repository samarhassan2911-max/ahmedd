import { MemoryPhoto, ApologyStatement, LoveCoupon, CoupleMessage } from '../types';

export const INITIAL_PHOTOS: MemoryPhoto[] = [
  {
    id: 'photo-1',
    title: 'better 🤍🦢',
    subtitle: 'Holding Your Hand',
    date: 'Yesterday Evening',
    timeTag: '6:26 PM',
    location: 'Our Cozy Spot',
    category: 'romantic',
    quote: '"Everything feels calmer when my hand is in yours."',
    description: 'My fingers wrapped around yours across the table, with the little white heart and swan that says it all: life is simply better together.',
    personalNote: 'Whenever I hold your hand, I forget the noise of the entire day. I am so sorry I let a bad mood get in the way of this peace.',
    sticker: '🤍🦢',
    artTheme: 'hands_white',
    likesCount: 142
  },
  {
    id: 'photo-2',
    title: 'New Post: SAMAR 🦋',
    subtitle: '@samarr.hassan21 & My Favorite Person',
    date: 'Yesterday',
    timeTag: 'Afternoon',
    location: 'Together in the City',
    category: 'romantic',
    quote: '"My favorite view in the world is your warm smile."',
    description: 'A candid snapshot of us where you were beaming and I had my chin in my hand, totally admiring you in your green sweatshirt.',
    personalNote: 'Look at how genuine your smile is here! I hate that I made that smile fade even for a single second yesterday. You deserve nothing but happiness.',
    sticker: '🦋✨',
    artTheme: 'insta_post',
    likesCount: 238
  },
  {
    id: 'photo-3',
    title: 'Thug Life Vibe 😎',
    subtitle: 'Black & White Cool Kids',
    date: 'Yesterday',
    timeTag: 'Goofy Moments',
    location: 'Making Memories',
    category: 'goofy',
    quote: '"Partners in crime, through thick, thin, and silliness."',
    description: 'Pixel sunglasses filter on, making cute funny faces while you smile with pride beside me in classic monochrome.',
    personalNote: 'We are such dorks together! Nobody gets my weird humor like you do. I promise to stop being petty and get back to being your goofy girl.',
    sticker: '😎🖤',
    artTheme: 'shades_bw',
    likesCount: 185
  },
  {
    id: 'photo-4',
    title: 'Our Playful Angles 📸',
    subtitle: 'Looking Up Together',
    date: 'Yesterday',
    timeTag: 'Cafe Vibes',
    location: 'Under the Ambient Lights',
    category: 'goofy',
    quote: '"From every single angle, you are my one and only."',
    description: 'A fun low-angle shot showing the warm cafe ceiling lights, your green shirt, and my floral printed sleeve resting comfortably next to you.',
    personalNote: 'Even when the camera angle is totally unhinged, being right next to you feels like home.',
    sticker: '📸🌿',
    artTheme: 'angles',
    likesCount: 97
  },
  {
    id: 'photo-5',
    title: 'My Lipstick Mark on Your Palm 💋',
    subtitle: 'Permanent Claim on Your Heart',
    date: 'Yesterday',
    timeTag: 'Sunny Afternoon Walk',
    location: 'Sidewalk Stroll',
    category: 'romantic',
    quote: '"Marked as Samar\'s property — no returns, no exchanges!"',
    description: 'Your hand holding that cold lime drink bottle with my pink/rose lipstick kiss stamped directly onto your palm.',
    personalNote: 'I put my kiss right on your hand so you could carry a piece of my love with you everywhere. My heart is yours, even when we disagree.',
    sticker: '💋🥤',
    artTheme: 'lipstick_palm',
    likesCount: 312
  },
  {
    id: 'photo-6',
    title: 'Two Ways To Live Life ☀️',
    subtitle: 'Sunny Walk by the Palms',
    date: 'Yesterday Morning',
    timeTag: 'Bright Sun & Blue Skies',
    location: 'Park Promenade',
    category: 'romantic',
    quote: '"There are only two ways to live your life... and I choose every day with you."',
    description: 'You in your terracotta shirt with that inspirational quote, and me with my white hijab and sunglasses on head, basking in the sun together.',
    personalNote: 'This was such a beautiful, sunny walk. The quote on your shirt was so true — having you in my life is the biggest miracle.',
    sticker: '☀️🌴',
    artTheme: 'park_sunny',
    likesCount: 204
  },
  {
    id: 'photo-7',
    title: 'Fish-Eye Face Filter 🤪',
    subtitle: 'Making Each Other Laugh',
    date: 'Yesterday Evening',
    timeTag: 'Uncontrollable Giggles',
    location: 'Late Night Table',
    category: 'goofy',
    quote: '"If you can laugh till your stomach hurts, you can overcome anything."',
    description: 'Wide-mouth funny filter distorting both of our faces with crescent moon decorations overhead, laughing until we cried.',
    personalNote: 'Look at how ridiculous we looked! I would rather laugh at dumb filters with you for hours than stay upset for another minute.',
    sticker: '🤪🌙',
    artTheme: 'funny_faces',
    likesCount: 167
  },
  {
    id: 'photo-8',
    title: 'life ... 55 PM Cozy Cafe ☕',
    subtitle: 'Warm Drinks & Deep Talks',
    date: 'Yesterday Evening',
    timeTag: '5:55 PM',
    location: 'The Cafe Corner',
    category: 'cozy',
    quote: '"Time slows down when you smile at me across the table."',
    description: 'Sitting opposite each other with the colorful patterned tablecloth, soft golden cafe glow, and your comforting grin.',
    personalNote: 'I love our conversations in quiet cafes. I want to buy you your favorite coffee today to make up for my grumpy moment.',
    sticker: '☕🕯️',
    artTheme: 'cafe_sunset',
    likesCount: 189
  },
  {
    id: 'photo-9',
    title: 'Under The Crescent Moon 🌙',
    subtitle: 'Peace, Warmth & Home',
    date: 'Yesterday Night',
    timeTag: 'Nighttime',
    location: 'Wooden Archway',
    category: 'cozy',
    quote: '"You are my quiet harbor after any storm."',
    description: 'Standing close with crescent and star festive hangings above, wrapped in soft scarves and warm jackets.',
    personalNote: 'Being near you brings me so much warmth. I never want to bring clouds into our sky.',
    sticker: '🌙⭐',
    artTheme: 'crescent_arch',
    likesCount: 220
  },
  {
    id: 'photo-10',
    title: 'Emerald Ring & Intertwined Hands 💍',
    subtitle: 'Our Special Promise',
    date: 'Yesterday Table Moments',
    timeTag: 'Precious Moments',
    location: 'Our Spot',
    category: 'promise',
    quote: '"My hand in your hand, through every high and low."',
    description: 'Holding hands tightly, with the shimmering emerald green ring on my finger, showing our bond and commitment.',
    personalNote: 'This ring and your hand in mine mean everything to me. I cherish our commitment and promise to always listen and understand you better.',
    sticker: '💍💚',
    artTheme: 'emerald_ring',
    likesCount: 389
  },
  {
    id: 'photo-11',
    title: 'Matching White Sneakers 👟',
    subtitle: 'Walking the Same Path',
    date: 'Yesterday Stroll',
    timeTag: 'Side by Side',
    location: 'Pavement & Sunset',
    category: 'promise',
    quote: '"One step at a time, side by side, always together."',
    description: 'Looking down at our crisp matching white sneakers standing together on the asphalt, ready for wherever our journey takes us.',
    personalNote: 'We match in our shoes, our hearts, and our dreams. Let\'s keep walking forward together without any lingering bad vibes.',
    sticker: '👟🤍',
    artTheme: 'white_sneakers',
    likesCount: 275
  }
];

export const APOLOGY_STATEMENTS: ApologyStatement[] = [
  {
    id: 'stmt-1',
    category: 'apology',
    badge: 'My Sincere Apology',
    emoji: '🥺',
    title: "I'm genuinely sorry for yesterday",
    statement: "I know I was difficult, stubborn, and reacted poorly. You didn't deserve that at all.",
    friendlyExplanation: "Sometimes when I get overwhelmed or tired, I let my frustration get the better of me. That is 100% on me, and I take full accountability."
  },
  {
    id: 'stmt-2',
    category: 'gratitude',
    badge: 'My Safe Harbor',
    emoji: '🤍',
    title: "You are the sweetest, most patient partner",
    statement: "You constantly show up with kindness, patience, and love even when I test your limits.",
    friendlyExplanation: "I never take your kindness for granted. You always try to make things easier, and I am so grateful to have you in my corner."
  },
  {
    id: 'stmt-3',
    category: 'promise',
    badge: 'My Promise to You',
    emoji: '🤝',
    title: "I promise to communicate with warmth first",
    statement: "Whenever something bothers me, I will take a breath, speak softly, and never take my stress out on you.",
    friendlyExplanation: "Our connection is too precious to let small misunderstandings linger. I will always choose understanding and gentleness over pride."
  },
  {
    id: 'stmt-4',
    category: 'memory',
    badge: 'Remember Yesterday',
    emoji: '📸',
    title: "Look at all the magic we built just yesterday",
    statement: "From funny filters to holding hands and sharing drinks, our laughter outweighs any argument.",
    friendlyExplanation: "Look at these photos! We smiled, we laughed, we held hands, we took matching shoe pics. One clumsy moment can't overshadow all this love."
  },
  {
    id: 'stmt-5',
    category: 'apology',
    badge: 'Peace Treaty',
    emoji: '🕊️',
    title: "Let's hit the reset button together",
    statement: "I want nothing more than to see your genuine, radiant smile again.",
    friendlyExplanation: "Can I make it up to you with your favorite meal, a warm long hug, and zero attitude for the rest of the week? (and beyond!)"
  },
  {
    id: 'stmt-6',
    category: 'promise',
    badge: 'Forever Team',
    emoji: '♾️',
    title: "It's you and me against the problem, always",
    statement: "We are on the exact same team, and my heart belongs entirely to you.",
    friendlyExplanation: "No pride, no ego — just you and me. Let's make today even sweeter than yesterday."
  }
];

export const INITIAL_COUPONS: LoveCoupon[] = [
  {
    id: 'coupon-1',
    title: 'Free Dinner / Treat of Your Choice 🍔🍕',
    description: 'Redeemable anytime! Samar pays for whatever food you are craving, no questions asked.',
    iconName: 'Utensils',
    code: 'SAMAR-TREATS-YOU',
    isRedeemed: false,
    colorBg: 'from-amber-500/10 to-orange-500/10 border-amber-300',
    perk: 'Valid at any restaurant or delivery spot'
  },
  {
    id: 'coupon-2',
    title: 'Instant 30-Minute Massage 💆‍♂️',
    description: 'A relaxing head, neck, and shoulder massage to melt away all stress.',
    iconName: 'Sparkles',
    code: 'MASSAGE-DELUXE',
    isRedeemed: false,
    colorBg: 'from-rose-500/10 to-pink-500/10 border-rose-300',
    perk: 'Can be requested right now or later'
  },
  {
    id: 'coupon-3',
    title: 'You Win the Next Argument (Free Pass) 🏆',
    description: 'Show this pass during any minor debate and Samar must instantly agree and say "You are 100% right".',
    iconName: 'Award',
    code: 'YOU-ARE-RIGHT-100',
    isRedeemed: false,
    colorBg: 'from-emerald-500/10 to-teal-500/10 border-emerald-300',
    perk: 'Guaranteed surrender & zero rebuttal'
  },
  {
    id: 'coupon-4',
    title: 'Cozy Movie Night (You Pick the Movie) 🎬',
    description: 'You pick whatever movie or show you want, plus blanket forts and favorite snacks.',
    iconName: 'Film',
    code: 'MOVIE-NIGHT-VIP',
    isRedeemed: false,
    colorBg: 'from-purple-500/10 to-indigo-500/10 border-purple-300',
    perk: 'No complaints, even if it is an action marathon'
  },
  {
    id: 'coupon-5',
    title: 'Unlimited Hugs & Forehead Kisses 🤗',
    description: 'Emergency warm squeeze whenever you need comfort, love, or reassurance.',
    iconName: 'HeartHandshake',
    code: 'WARMTH-UNLIMITED',
    isRedeemed: false,
    colorBg: 'from-pink-500/10 to-rose-500/10 border-pink-300',
    perk: 'Never expires, infinite refills'
  },
  {
    id: 'coupon-6',
    title: 'Coffee & Dessert Date on Me ☕🍰',
    description: 'We sit down, drink warm coffee, eat dessert, and just talk and laugh like yesterday.',
    iconName: 'Coffee',
    code: 'COFFEE-LOVER-SAMAR',
    isRedeemed: false,
    colorBg: 'from-amber-600/10 to-yellow-500/10 border-yellow-300',
    perk: 'Includes extra whipped cream & deep talks'
  }
];

export const INITIAL_MESSAGES: CoupleMessage[] = [
  {
    id: 'msg-1',
    sender: 'Samar 🦋',
    message: "I put together all our photos from yesterday because I wanted to remind you of how happy we make each other. I'm so sorry my love ❤️",
    timestamp: 'Just now',
    moodEmoji: '🥺❤️',
    color: 'bg-rose-50 border-rose-200 text-rose-950'
  },
  {
    id: 'msg-2',
    sender: 'Samar 🦋',
    message: "Check the lipstick mark photo! You are officially claimed, so you're not allowed to stay mad at me for too long 😜💋",
    timestamp: '5m ago',
    moodEmoji: '💋✨',
    color: 'bg-amber-50 border-amber-200 text-amber-950'
  }
];
