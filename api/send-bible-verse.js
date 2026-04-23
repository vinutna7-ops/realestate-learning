const VERSES = [
  // God is With You
  { text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", ref: "Joshua 1:9" },
  { text: "Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.", ref: "Isaiah 41:10" },
  { text: "Be strong and courageous. Do not be afraid or terrified, for the Lord your God goes with you; he will never leave you nor forsake you.", ref: "Deuteronomy 31:6" },
  { text: "Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.", ref: "Psalm 23:4" },
  { text: "And surely I am with you always, to the very end of the age.", ref: "Matthew 28:20" },
  // God Loves You
  { text: "I have loved you with an everlasting love; I have drawn you with unfailing kindness.", ref: "Jeremiah 31:3" },
  { text: "Neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God.", ref: "Romans 8:38-39" },
  { text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.", ref: "John 3:16" },
  { text: "The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will rejoice over you with singing.", ref: "Zephaniah 3:17" },
  { text: "This is how God showed his love among us: He sent his one and only Son into the world that we might live through him.", ref: "1 John 4:9" },
  // Peace & Calm
  { text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God will guard your hearts and your minds in Christ Jesus.", ref: "Philippians 4:6-7" },
  { text: "Peace I leave with you; my peace I give you. Do not let your hearts be troubled and do not be afraid.", ref: "John 14:27" },
  { text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you.", ref: "Isaiah 26:3" },
  { text: "The Lord gives strength to his people; the Lord blesses his people with peace.", ref: "Psalm 29:11" },
  { text: "Let the peace of Christ rule in your hearts, since as members of one body you were called to peace.", ref: "Colossians 3:15" },
  // Strength & Courage
  { text: "I can do all this through him who gives me strength.", ref: "Philippians 4:13" },
  { text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary.", ref: "Isaiah 40:31" },
  { text: "God is our refuge and strength, an ever-present help in trouble.", ref: "Psalm 46:1" },
  { text: "My grace is sufficient for you, for my power is made perfect in weakness.", ref: "2 Corinthians 12:9" },
  { text: "The Lord is my rock, my fortress and my deliverer; my God is my rock, in whom I take refuge.", ref: "Psalm 18:2" },
  // Comfort & Hope
  { text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.", ref: "Psalm 34:18" },
  { text: "May the God of hope fill you with all joy and peace as you trust in him.", ref: "Romans 15:13" },
  { text: "Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.", ref: "Lamentations 3:22-23" },
  { text: "May our Lord Jesus Christ himself and God our Father, who loved us and by his grace gave us eternal encouragement and good hope, encourage your hearts.", ref: "2 Thessalonians 2:16" },
  { text: "He heals the brokenhearted and binds up their wounds.", ref: "Psalm 147:3" },
  // God is With Your Family
  { text: "Believe in the Lord Jesus, and you will be saved — you and your household.", ref: "Acts 16:31" },
  { text: "All your children will be taught by the Lord, and great will be their peace.", ref: "Isaiah 54:13" },
  { text: "Blessed are all who fear the Lord, who walk in obedience to him. You will eat the fruit of your labor; blessings and prosperity will be yours.", ref: "Psalm 128:1-4" },
  { text: "The Lord's curse is on the house of the wicked, but he blesses the home of the righteous.", ref: "Proverbs 3:33" },
  { text: "As for me and my household, we will serve the Lord.", ref: "Joshua 24:15" },
  // Trust God
  { text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.", ref: "Proverbs 3:5-6" },
  { text: "Commit your way to the Lord; trust in him and he will do this.", ref: "Psalm 37:5" },
  { text: "When you pass through the waters, I will be with you; and when you pass through the rivers, they will not sweep over you.", ref: "Isaiah 43:2" },
  { text: "Never will I leave you; never will I forsake you.", ref: "Hebrews 13:5" },
  { text: "When I am afraid, I put my trust in you.", ref: "Psalm 56:3" },
  // Joy & Gratitude
  { text: "The joy of the Lord is your strength.", ref: "Nehemiah 8:10" },
  { text: "This is the day the Lord has made; let us rejoice and be glad in it.", ref: "Psalm 118:24" },
  { text: "Rejoice always, pray continually, give thanks in all circumstances.", ref: "1 Thessalonians 5:16" },
  { text: "Every good and perfect gift is from above, coming down from the Father of the heavenly lights.", ref: "James 1:17" },
  { text: "You make known to me the path of life; you will fill me with joy in your presence.", ref: "Psalm 16:11" },
  // God's Care
  { text: "Cast all your anxiety on him because he cares for you.", ref: "1 Peter 5:7" },
  { text: "Look at the birds of the air; they do not sow or reap or store away in barns, and yet your heavenly Father feeds them. Are you not much more valuable than they?", ref: "Matthew 6:26" },
  { text: "The Lord will keep you from all harm — he will watch over your life; the Lord will watch over your coming and going.", ref: "Psalm 121:7-8" },
  { text: "Indeed, the very hairs of your head are all numbered. Don't be afraid; you are worth more than many sparrows.", ref: "Luke 12:7" },
  { text: "He will cover you with his feathers, and under his wings you will find refuge; his faithfulness will be your shield.", ref: "Psalm 91:4" },
  // Assurance & Faith
  { text: "Now faith is confidence in what we hope for and assurance about what we do not see.", ref: "Hebrews 11:1" },
  { text: "Everything is possible for one who believes.", ref: "Mark 9:23" },
  { text: "Faith comes from hearing the message, and the message is heard through the word about Christ.", ref: "Romans 10:17" },
  { text: "The Lord is my light and my salvation — whom shall I fear?", ref: "Psalm 27:1" },
  { text: "Take heart! I have overcome the world.", ref: "John 16:33" },
  // More Encouragement
  { text: "Truly he is my rock and my salvation; he is my fortress, I will never be shaken.", ref: "Psalm 62:6" },
  { text: "Surely God is my salvation; I will trust and not be afraid. The Lord is my strength and my defense.", ref: "Isaiah 12:2" },
  { text: "The Lord is a refuge for the oppressed, a stronghold in times of trouble.", ref: "Psalm 9:9" },
  { text: "The Lord is good, a refuge in times of trouble. He cares for those who trust in him.", ref: "Nahum 1:7" },
  { text: "The Lord is near to all who call on him, to all who call on him in truth.", ref: "Psalm 145:18" },
  { text: "See, I have engraved you on the palms of my hands; your walls are ever before me.", ref: "Isaiah 49:16" },
  { text: "We wait in hope for the Lord; he is our help and our shield.", ref: "Psalm 33:20" },
  { text: "And we know that in all things God works for the good of those who love him.", ref: "Romans 8:28" },
  { text: "I lift up my eyes to the mountains — where does my help come from? My help comes from the Lord.", ref: "Psalm 121:1" },
  { text: "The Lord will fight for you; you need only to be still.", ref: "Exodus 14:14" },
  { text: "Cast your cares on the Lord and he will sustain you; he will never let the righteous be shaken.", ref: "Psalm 55:22" },
  { text: "The Lord will guide you always; he will satisfy your needs in a sun-scorched land.", ref: "Isaiah 58:11" },
  { text: "Though I walk in the midst of trouble, you preserve my life.", ref: "Psalm 138:7" },
  { text: "I have come that they may have life, and have it to the full.", ref: "John 10:10" },
  { text: "Take delight in the Lord, and he will give you the desires of your heart.", ref: "Psalm 37:4" },
  { text: "Whether you turn to the right or to the left, your ears will hear a voice behind you, saying, 'This is the way; walk in it.'", ref: "Isaiah 30:21" },
  { text: "They will have no fear of bad news; their hearts are steadfast, trusting in the Lord.", ref: "Psalm 112:7" },
  { text: "For no word from God will ever fail. Nothing is impossible with God.", ref: "Luke 1:37" },
  { text: "Wait for the Lord; be strong and take heart and wait for the Lord.", ref: "Psalm 27:14" },
  { text: "Praise the Lord, my soul, and forget not all his benefits.", ref: "Psalm 103:2" },
  { text: "Even to your old age and gray hairs I am he who will sustain you. I have made you and I will carry you.", ref: "Isaiah 46:4" },
  { text: "Because your love is better than life, my lips will glorify you.", ref: "Psalm 63:3" },
  { text: "Let us hold unswervingly to the hope we profess, for he who promised is faithful.", ref: "Hebrews 10:23" },
  { text: "Your word is a lamp for my feet, a light on my path.", ref: "Psalm 119:105" },
  { text: "May these words of my mouth and this meditation of my heart be pleasing in your sight, Lord.", ref: "Psalm 19:14" },
  { text: "You will go out in joy and be led forth in peace; the mountains and hills will burst into song before you.", ref: "Isaiah 55:12" },
  { text: "Weeping may stay for the night, but rejoicing comes in the morning.", ref: "Psalm 30:5" },
  { text: "For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.", ref: "2 Timothy 1:7" },
  { text: "The Lord God is a sun and shield; the Lord bestows favor and honor; no good thing does he withhold from those whose walk is blameless.", ref: "Psalm 84:11" },
  { text: "Lord, be gracious to us; we long for you. Be our strength every morning, our salvation in time of distress.", ref: "Isaiah 33:2" },
  { text: "The Lord is my strength and my shield; my heart trusts in him, and he helps me.", ref: "Psalm 28:7" },
  { text: "For he will command his angels concerning you to guard you in all your ways.", ref: "Psalm 91:11" },
  { text: "Be still, and know that I am God.", ref: "Psalm 46:10" },
  { text: "Some trust in chariots and some in horses, but we trust in the name of the Lord our God.", ref: "Psalm 20:7" },
  { text: "Taste and see that the Lord is good; blessed is the one who takes refuge in him.", ref: "Psalm 34:8" },
  { text: "My comfort in my suffering is this: Your promise preserves my life.", ref: "Psalm 119:50" },
  { text: "The Lord is my shepherd, I lack nothing.", ref: "Psalm 23:1" },
  { text: "As for God, his way is perfect: The Lord's word is flawless; he shields all who take refuge in him.", ref: "Psalm 18:30" },
  { text: "May your unfailing love be my comfort, according to your promise to your servant.", ref: "Psalm 119:76" },
  { text: "For as high as the heavens are above the earth, so great is his love for those who fear him.", ref: "Psalm 103:11" },
  { text: "The Lord is good to all; he has compassion on all he has made.", ref: "Psalm 145:9" },
  { text: "Praise be to God, who has not rejected my prayer or withheld his love from me!", ref: "Psalm 66:20" },
  { text: "Give thanks to the Lord, for he is good. His love endures forever.", ref: "Psalm 136:1" },
  { text: "He will not let your foot slip — he who watches over you will not slumber.", ref: "Psalm 121:3" },
  { text: "In God, whose word I praise — in God I trust and am not afraid.", ref: "Psalm 56:4" },
  { text: "For you have been my hope, Sovereign Lord, my confidence since my youth.", ref: "Psalm 71:5" },
  { text: "But you, Lord, are a compassionate and gracious God, slow to anger, abounding in love and faithfulness.", ref: "Psalm 86:15" },
  { text: "When anxiety was great within me, your consolation brought me joy.", ref: "Psalm 94:19" },
  { text: "The Lord delights in those who fear him, who put their hope in his unfailing love.", ref: "Psalm 147:11" },
  { text: "Let everything that has breath praise the Lord. Praise the Lord!", ref: "Psalm 150:6" },
  { text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.", ref: "Jeremiah 29:11" },
  { text: "The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace.", ref: "Numbers 6:24-26" },
  { text: "Come to me, all you who are weary and burdened, and I will give you rest.", ref: "Matthew 11:28" },
  { text: "She is clothed with strength and dignity; she can laugh at the days to come.", ref: "Proverbs 31:25" },
  { text: "I am the resurrection and the life. The one who believes in me will live, even though they die.", ref: "John 11:25" },
];

const VERSES_PER_EMAIL = 2;
const START_DATE = new Date('2026-04-19').getTime();

function getVersesForToday() {
  const daysSinceStart = Math.floor((Date.now() - START_DATE) / 86_400_000);
  const period = Math.floor(daysSinceStart / 3);
  const totalGroups = Math.floor(VERSES.length / VERSES_PER_EMAIL);
  const groupIndex = period % totalGroups;
  const start = groupIndex * VERSES_PER_EMAIL;
  return VERSES.slice(start, start + VERSES_PER_EMAIL);
}

export default async function handler(req, res) {
  try {
    const verses = getVersesForToday();

    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: 'service_pgbqktd',
        template_id: 'template_4162g67',
        user_id: 'UwZ5HvNPp7WV2ISnr',
        accessToken: 'wGi9a4fFI9jUAWWXqwSnM',
        template_params: {
          to_name: 'Mom',
          verse_1_text: verses[0].text,
          verse_1_ref: verses[0].ref,
          verse_2_text: verses[1].text,
          verse_2_ref: verses[1].ref,
        }
      })
    });

    const text = await response.text();
    res.status(200).json({ ok: true, emailjs: text });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
