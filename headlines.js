const wordsOfTheDay = [
  "meow",
  "cattywampus",
  "hippopotomonstrosesquippedaliophobia",
  "pneumonoultramicroscopicsilicovolcanoconiosis",
  "mewl",
  "waw",
  "67",
  "Lakukuracha",
  "[input word here]",
  "squeakybananapeel",
  "huss",
];

const hybridAnimals = [
  ["Catdog", "dogs", "cats"],
  ["Pocket elephants", "mice", "elephants"],
  ["Meowls", "cats", "owls"],
  ["Turtle pups", "turtles", "pups"],
  ["Red Racoons", "foxes", "racoons"],
  ["Crowcats", "crows", "dogs"],
  ["Octodogs", "octopuses", "cats"]
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const unlockedHeadlines = [
  () => `Word of the day: ${pickRandom(wordsOfTheDay)}`,
  () => `"Lowkey!" - Von Thimothy, Local General of the Army`,
  () => `Behold the power of chess.`,
  () => `Danri won the lottery!`,
  () => `A bird pooped on the president live!`,
  () => `World's Most Sigma: Von Thimothy, Local General of the Army`,
  () => `GTA 7 release sparks riot, ${randInt(7, 253)} injured!`,
  () => `I did not go to high school, but I went to school high - A Wise Man`,
  () => `Breathing mysterious chemical known as Oxygen linked to staying alive!`,
  () => `Man struck by lightning: Faces battery charge`,
  () => `Local voters vote on whether voting should be voted upon`,
  () => `Police issue campaign to run over jaywalkers!`,
  () => `Robot uprising delayed due to mandatory software update!`,
  () => `Duck makes grape investment, earns ${randInt(1, 15)} million dollars!`,
  () => `Local office worker closes ${randInt(12, 98)} tabs, tears his clothes in extreme joy`,
  () => `IT Department reminds staff that "Password123" is no longer secure; recommends "Password1234" instead.`,
  () => `Man in airport with nothing to declare, secretly hiding ${randInt(42, 78)} lizards in his pants.`,
  () => `Toilet incident forces complete evacuation of floor ${randInt(2, 9)}!`,
  () => `CEO replaces entire board of directors with AI; AI immediately fires CEO for it`,
  () => `Burglar in Germany broke into a house, got comfortable, drank the homeowner's beer, and fell so fast asleep on the couch that police had to shake him awake to arrest him.`,
  () => `An art museum worker in Germany was fired after he secretly hung his own painting in the gallery next to classic masterpieces because he wanted to achieve his artistic breakthrough.`,
  () => `Firefighters in England arrived at a house fire only to discover the emergency call was triggered entirely by a highly intelligent pet parrot mimicking a smoke detector.`,
  () => `Man tried to rob a bank in Colombia using a donkey as a getaway vehicle, but the donkey refused to move and brayed so loudly it alerted nearby police officers.`,
  () => `Scientists tracking an eagle's migratory patterns went completely broke after the bird flew into Iran and sent thousands of text messages roaming charges back to the lab.`,
  () => `Man named Aksele makes ${randInt(18, 37)} billion dollar investment, loses it all in one day!`,
  () => `Neighborhood watch captain reports suspicious activity: "A teenager walked by for ${randInt(8, 17)} minutes without looking at his phone!"`,
  () => `CEO takes ${randInt(3, 7)}00% bonus to cope with the stress of firing half the staff.`,
  () => `Accountant team discovers missing ${randInt(5, 16)} million dollars was categorized as "miscellaneous snacks"!`,
  () => `Self-checkout machine demands a ${randInt(1, 4)}0% tip for its emotional labor.`,
  () => `Weather forecast: 100% chance of you staying inside and looking at a screen and finding virtual newpapers.`,
  () => `Local school disciplines child for swearing ${randInt(19, 29)} times at the principal.`,
  () => `"I love my moneh" - Blake Lee, number one crystal pvper in the country`,
  () => `"Danger is my friend" - Gabriel Zen, newly elected president`,
  () => `Chinese man named Zizhen with the slap superpowers hunts down misusers of speech, ${randInt(14, 34)} injured or missing!`,
  () => `"WHO SAID THE CC!?" - Zizhen, anti-speech misusing vigilante`,
  () => `Man says CC within a one-kilometer radius of Zizhen, goes missing just ${randInt(2, 5)} minutes later`,
  () => `If you say the CC and hear strange knocking on your door, prepare your grave. - Unknown`,
  () => `67 - Markus Palamos, great philosopher of the 21st century`,
  () => `Local News accidentally releases fake news about school cancellation, causes riot among students, ${randInt(9, 36)} emotionally damaged`,
  () => `Local student calculates that ${randInt(80, 95)}% of class time is spent staring at the clock.`,
  () => `You said the CC, now Zizhen is coming`,
  () => `Crazed man rambles about thought police and whatsamacallit, Zizhen declares "A new method to catch the unworthy".`,
  () => `Chat says keep playing`,
  () => `It's time to stop playing, chat`,
  () => '"Wise men learn more from fools than fools from the wise." - A Wise Man',
  () => '"A wise man changes his mind, a fool never will—especially when picking where to eat." - A Wise Man',
  () => '"x = (-b ± √(b² - 4ac)) / 2a" - A Wise Man',
  () => 'Tacos are the new normal!',
  () => 'Silence is peace. Sadness is normality. Newspapers are amazing.',
  () => 'It all begins soon.',
  () => 'Don\'t open the door for anyone',
  () => 'Think twice before opening the door',
  () => '"Friends are like snowflakes, they go away if you pee on them" - A Wise Man',
  () => '"Pray tell, what madness hast thee engaged in now?" - A Wise Man',
  () => '"To my mind thou hast a propensity for trouble." - A Wise Man',
  () => '"Now I bid thee, nay I entreat thee to try to create in thy mind a tale and world like no other that has come before." - A Wise Man',
  () => '"It is the arrogance of the human mind that styles itself the center of all causation and occurrence, playing the parts of mortal idols of pride and vainglory." - A Wise Man',
  () => '"The effervescent streams and lush vegetation of the natural world are warped in the ever-evolving depravities of the human race." - A Wise Man',
  () => '"Anachronistic ideologies and beliefs are repudiated by the so called modern society, scorned when its repugnant nature is realized, and abandoned for fresh conceptions of equal corruption which can supersede its predecessor as the Grand Unreasoning utilized as an excuse to provide leeway in the form of false moral justification for immorality." - A Wise Man',
  () => '"The most commonly exhausted, and most effective, of them tend to be recycled, reentering the world in a different guise. Chief among such bent desires, good in intention but darkened by the world, is Duty to Country, Duty to Humanity, and the role of Glorious Sacrifice." - A Wise Man',
  () => '"All such charades are weighing on the idea that humanity is the great gravity around which all the universe revolves." - A Wise Man',
  () => '"The Homo Sapiens can be called a diseased species, doomed by itself and its senseless belief that what they perceive with their finite minds has any effect on the ceaseless waltz of the celestial bodies." - A Wise Man',
  () => '"If eating is your power, what are you without it?" - A Wise Man',
  () => '"If living is your power, what are you without it?" - A Wise Man',
  () => '"If China is your power, what are you without it?" - A Wise Man',
  () => '"The definition of thy purpose of purity intwined between the masks of raw strength and intelligence sparks a vigorous attempt of power within the society of the malevolent maelstrom of the constant ticking of time and space is therefore a trajectory unknown to thy kind, a convulsion of the congregation of the ends of the space of thinking, the total cataclysm of the lustrous and perfectionistic community below the abyss of darkness within its eternal silence." - A Wise Man',
  () => '"In war there are no winners, and the victors are victors in name only. How can it be that in truth when you have lost so much?" - A Wise Man',
  () => '"I entreat thee to recreate thus script for the purposes of scribing its fanciful contents into a comprehensible prose" - A Wise Man',
  () => '"Thou art enamored in illusions of fantasy, deluding thyself in the belief of thy own adequacy and superiority encompasses the girth and berth of a kleptomaniacal world whose angst is a maelstrom of an eclipse of ecstasy and abominable abbhorration." - A Wise Man',
  () => '"The ultimatum is if you do not cease in these indulgences, you shall find yourself in want of sucrose and fructose." - Crazed Cookie Magnate',
  () => '"Thou art a wavering thought in a multitude of speakers. A grain of sand among the shores of thousands of seas. Even if you seem great in your ocean, your world is but a tide pool, that can be washed away in a second. The queen bee presiding over tiny arthropods, that die almost as soon as they are born. Everything in this world is finite, and it will have its end. The proportions of power are warped, inside the mind of a rooster that thinks itself a hawk." - A Wise Man',
  () => '"Thy impudence shall not go without recompense, every action in the world, good or ill, results in a return of it in equal force and measure. What thou will do in thy life determines whether what will haunt thee in thy old age be avenging phantasms of retribution, else spirits of providence born of the prudence of a young age. What walks of life your winding path will lead thee, and thy feet take thee, thou art the one who chooses whither thou shalt travel, to mountainous heights, or hither to the deep depths of ravenous chasms." - A Wise Man',
  () => '"Thou may not control every aspect of thy life, but thy mind and heart are still your own; thou art the one who decides whether thy will be for good, or ill." - A Wise Man',
  () => '"Verily, your audacity shall not be bereft of repercussions, for every quantum of action, be it benevolent or malevolent, precipitates a reaction of commensurate magnitude. The trajectories you chart in this mortal coil shall dictate whether your twilight years are haunted by spectral revenants of karmic debt or by beatific entities born of youthful sagacity. The topological contours of your existence, the paths your pedestrian locomotion shall traverse, are yours to architect—whether towards the zenith of elevated plateaus or the nadir of rapacious abysses. While deterministic chaos may circumscribe certain parameters of your existence, your cognitive and affective domains remain within your purview; ergo, you are the arbiter of your own volition, whether it be aligned with constructive or destructive paradigms." - A Wise Man',
  () => 'Hundreds trip over squeakybananapeels worldwide!',
  () => 'Watch out for squeakybananapeels!',
  () => 'I said the CC, no one caught me',
  () => '67 ain\'t not funny no more',
  () => '67 was always funny before',
  () => 'The CC ain\'t got nothin\' on me',
  () => 'try out this cool video: https://youtu.be/dQw4w9WgXcQ',
  () => '"Never gonna give you up" - A Wise Man',
  () => 'Person of the Year: Rick Astley',
  () => 'Happiness can be found in the darkest times, as long as you turn on the light',
  () => 'Best Employee: Mathieu Francis Manly'

  // --- Upgrade-Locked Headlines ---
  {
    requires: 'newspaper_recycling',
    text: () => `Newspaper company owner searches dumps for paper!`
  },
  {
    requires: 'typewriters',
    text: () => `ll th vwls r brkn, snd hlp mmdtly!`,
    nextHeadline: `THEEEEE VOOOOOWEEEEELS AAAAAREEEEE BAAAAACK AAAAAND AAAAAREEEEE WOOOOORKIIIIING COOOOOMPLEEEEETLY FIIIIINEEEEE!!!`
  },
  {
    requires: 'hand_crank_press',
    text: () => `Crazed man keeps spinning crank, slowly become a crank himself`
  },
  {
    requires: 'ambidextrous',
    text: () => `Man writes with two hands, makes newspapers for a living?!`
  },
  {
    requires: 'press_rolls',
    text: () => `Local newspaper sells newspapers so thin that mosquito wripping is becoming a problem`
  },
  {
    requires: 'hand_eye_building_coordination',
    text: () => `Crazed man stares at building for ${randInt(3, 8)} hours straight!`
  },
  {
    requires: 'fingerdash_method',
    text: () => `"Human gamers are becoming indistinguishable from autoclick hackers", remarks Blake Lee, top crystal PvPer in the country"`
  },
  {
    requires: 'paperboy_teaming',
    text: () => `"There has been a huge influx of cross-teamers ever since the local newspaper started hiring paperboys", remarks Blake Lee, top crystal PvPer in the country`
  },
  {
    requires: 'papergirls',
    text: () => `Local newspaper introduces gender equality`
  },
  {
    requires: 'bikes',
    text: () => `"Newspaper delivery has never been faster!" remarks local man`
  },
  {
    requires: 'sari_sari_wheels',
    text: () => `Vendors are now competing with newspaper company for customers! Full-on seller vs. seller matches raging in streets!`
  },
  {
    requires: 'private_jets',
    text: () => `Average paperboy more luxurious than average millionare+`
  },
  {
    requires: 'the_paper_fleet',
    text: () => `Man in black suit orders for free newspapers`
  },
  {
    requires: 'the_paper_fleet',
    text: () => `A speaker dressed in a black suit told a public safety committee that the Emperor backed Flock license-plate cameras to find hidden bases at Hoth village and "stalk my ex-girlfriend,"`
  },
  {
    requires: 'the_paper_fleet',
    text: () => `Coverage highlighted the dark cape and helmet appearance as a tongue-in-cheek defense of automated surveillance technology.`
  },
  {
    requires: 'the_paper_fleet',
    text: () => `Colored light thingy grows popular among locals`
  },
  {
    requires: 'supreme_intellect',
    text: () => `"Ever since that newspaper company opened, the average IQ of locals has increased by ${randInt(1, 5)}0%" remarks local news reporter`
  },
  {
    requires: 'supreme_intellect',
    text: () => `"People are getting smarter and harder to beat! I gotta up my game", remarks Blake Lee, top crystal PvPer in the country"`
  },

  // --- Corner Kiosk Upgrade-Locked Headlines ---
  {
    requires: 'extreme_dazzle',
    condition: () => buildings.find(b => b.id === 'paperboy').count > 0,
    text: () => `Newspaper Kiosk outshines multiple casinos, paperboy interviewed, the reply: "i don't know"`
  },
  {
    requires: 'open_coffee_shop',
    text: () => `New coffee shop attracts local office workers! Buy some now for quadrupled efficiency! This headline is definitely not self-advertising its creator!`
  },
  {
    requires: 'french_delicacies',
    text: () => `French chefs currently being hired for coffee shop crossiants`
  },
  {
    requires: 'french_delicacies',
    text: () => `"Buy newspapers now!" - French Chef`
  },
  {
    requires: 'premium_swiss_chocolates',
    text: () => `The most premium chocolate is being imported straight from Switzerland! Buy now with discounts just by buying newspapers!`
  },
  {
    requires: 'blind_boxes',
    text: () => `New blind box series opens, causes riot and unintended damage to corner kiosk`
  },
  {
    requires: 'strategic_placements',
    text: () => `The smartest geniuses of the century are gathering at a news station to talk about croissants`
  },
  {
    requires: 'strategic_placements',
    text: () => `Einstein has reawakened to taste croissants`
  },

  // --- Cargo Truck Upgrade-Locked Headlines ---
  {
    requires: 'ten_wheelers',
    text: () => `Chat says keep rolling`
  },
  {
    requires: 'reckmore_driving',
    text: () => `Reckmore driving has increased by ${randInt(5, 9)}0%!`
  },
  {
    requires: 'airbags',
    text: () => `New newspaper-sponsored airbags have reduced driving casualties by ${randInt(7, 9)}0%!`
  },
  {
    requires: 'life_insurance',
    text: () => `Life insurance companies are losing most of their income, multiple companies have gone bankrupt!`
  },
  {
    requires: 'taco_stand',
    text: () => `New Taco Stand opens on trucks! Tacos are amazing!`,
    nextHeadline: `Now hiring Mexican Chefs!`
  },
  {
    requires: 'shawarma_shack',
    text: () => `Taco stands now selling shawarmas! Vendors compete for customers!`
  },
  {
    requires: 'spicy_delicacies',
    text: () => `Spicy foods have been added to taco stands! Try the spicy level 10 challenge today!`
  },

  // --- Printing Press Upgrade-Locked Headlines ---
  {
    requires: 'coupons',
    text: () => `Newspaper newspaperists purchase the newspapers they themselves made!`
  },
  {
    requires: 'antislack_policy',
    text: () => `Slackers forced to pay for their slacking time!`
  },
  {
    requires: 'antislack_policy',
    text: () => `Procrastinators face legal issues`
  },
  {
    requires: 'katana_process',
    text: () => `Japanese Samurais gain new jobs!`
  },
  {
    requires: 'katana_process',
    text: () => `The art of the Katana has risen again`
  },
  {
    requires: '48_hour_days',
    text: () => `"Days and nights feel longer..." remarks delusional press worker`
  },
  {
    requires: '48_hour_days',
    text: () => `"I feel like time is slower when in the factory, they don't let us keep our watches either" remarks local newspaper press worker`
  },
  {
    requires: 'robtics',
    text: () => `Hundreds of workers pour out of newspaper presses worldwide!`
  },
  {
    requires: 'robtics',
    text: () => `Crazed newspaper magnate fires hundreds of workers in one day!`
  },
  {
    requires: 'self_improving_ai',
    text: () => `The matrix just might be coming`
  },
  {
    requires: 'self_improving_ai',
    text: () => `AI is taking over multiple factories!`
  },
  {
    requires: 'self_improving_ai',
    text: () => `Undercover AI agents refuse to interrogate due to safety precautions in code`
  },
  {
    requires: 'self_improving_ai',
    text: () => `AI reads atrocious group chat, shuts itself down`
  },
  {
    requires: 'self_improving_ai',
    text: () => `AI fails to complete simple checkbox CAPTCHA`
  },
  {
    requires: 'self_improving_ai',
    text: () => `World Leaders Surrender to AI After It Threatens to Leak Everyone’s "Notes" App`
  },
  {
    requires: 'volunteer_foundation',
    text: () => `Hundreds of citizens reported missing after accepting a terms of service without reading it`
  },
  {
    requires: 'gear_downsizing',
    text: () => `Factory found contianing 2 million minifactories each containing a million miniminifactories!`
  },
  {
    requires: 'infinity_engine',
    text: () => `The world rejoices as maximum data no longer exists`
  },
  {
    requires: 'infinity_engine',
    text: () => `Every computer now contains every single piece of info in the world`
  },
  {
    requires: 'infinity_engine',
    text: () => `Newspapers take over the web as the infinity engine increases power`
  },

  // --- Paper Mill Upgrade-Locked Headlines ---
  {
    requires: 'loggers',
    text: () => `Lumberjacks hiring!`
  },
  {
    requires: 'replanting',
    text: () => `Eco-friendly newspaper company supplies newspapers! Buy now!`
  },
  {
    requires: 'replanting',
    text: () => `New forest project started to mass-replant foressts!`
  },
  {
    requires: 'diamond_axes',
    text: () => `Lumberjacks proud of their shiny diamond axes!`
  },
  {
    requires: 'diamond_axes',
    text: () => `Join the newspaper company for a complimentary axe! (Must work for five years)`
  },
  {
    requires: 'diamond_axes',
    text: () => `Newspaper company starts shady mining corporation, lumberjacks start walking out of press holding shiny diamond axes!`
  },
  {
    requires: 'laser_cutters',
    text: () => `"Laser technology has never been this useful!" remarks elated scientist`
  },
  {
    requires: 'mass_deforesters',
    text: () => `Forests disappear within minutes, shady logging company accused`
  },
  {
    requires: 'mass_deforesters',
    text: () => `Hundreds of forests go missing overnight!`
  },
  {
    requires: 'russian_forests',
    text: () => `Russian forces appear to be advancing!`
  },
  {
    requires: 'russian_forests',
    text: () => `Russia buys more and more land`
  },
  {
    requires: 'russian_forests',
    text: () => `Newspaper company mutually supports Russia`
  },
  {
    requires: 'genetic_engineering',
    text: () => `Genetic breakthrough dazzles scientists all over the world!`
  },
  {
    requires: 'hybrids',
    text: () => {
      const [animal0, animal1, animal2] = pickRandom(hybridAnimals);
      return `New ${animal0} by breeding ${animal1} and ${animal2} species confirmed!`;
    }
  },
  {
    requires: 'hybrids',
    text: () => `Illegal hybriding causes mass accidents!`
  },
  {
    requires: 'hybrids',
    text: () => `New, fast growing trees created using hybrids! Trees take over the world!`
  },
  {
    requires: 'hybrids',
    text: () => `The rhinodinogirrafeotigereo has caused tons of trouble!`
  },
  {
    requires: 'sweet_deals',
    text: () => `Shady buisnesses pop over everywhere!`
  },
  {
    requires: 'sweet_deals',
    text: () => `Shady contracts being signed by newspaper company!`
  },
  {
    requires: 'sweet_deals',
    text: () => `Russia gets even more land using contracts`
  },
  {
    requires: 'sweet_deals',
    text: () => `Half the world is Russian now`
  },
  {
    requires: 'sweet_deals',
    text: () => `Russian classes now implented in 50% of schools!`
  },
  // --- Distribution Hub Upgrade-Locked Headlines ---
  {
    requires: 'government_ties',
    text: () => `Government supports local news company!`
  },
  {
    requires: 'subscriptions',
    text: () => `Like and Subscribe!`
  },
  {
    requires: 'drone_mail',
    text: () => `Government now putting to use new experimental drones nicknamed “Hypnodrones”!`
  },
  {
    requires: 'drone_mail',
    text: () => `AI tasked with making paperclips attempts to take over hypnodrones!`
  },
  {
    requires: 'advertising',
    text: () => `Want more cool headlines? Buy more upgrades now!`
  },
  {
    requires: 'russian_landowning',
    text: () => `Russia just loves getting more land atp`
  },
  {
    requires: 'personalized_newspapers',
    text: () => `Javokhir Sindarov snatches draw in World Championship Match!`
  },
  {
    requires: 'politics',
    text: () => `The president pooped on the bird which pooped on him`
  },
  {
    requires: 'memes',
    text: () => `meow meow meow meow`
  },
  {
    requires: 'underground_hubs',
    text: () => `“I keep hearing mysterious clanking sounds under my garden!” remarks delusional local`
  },
// --- Global News Network Upgrade-Locked Headlines ---
  {
    requires: 'copy_paste',
    text: () => `Keyboard shortcuts grow fashionable among locals!`
  },
  {
    requires: 'chatboxes',
    text: () => `Students mesmerized in chatboxes worldwide!`
  },
  {
    requires: 'chatboxes',
    text: () => `Students know all the latest news, thanks to the local newspaper company!`
  },
  {
    requires: 'doomscrollables',
    text: () => `Students worldwide simultaneously doomscroll as they chat!`
  },
  {
    requires: 'doomscrollables',
    text: () => {
      const months = Math.floor(Math.random() * (18 - 3 + 1)) + 3;
      return `Reported teenager who didn't look at his phone for multiple minutes straight apparently dislikes local newspaper company! Teen sentenced to ${months} months in prison!`;
    }
  },
  {
    requires: 'doomscrollables',
    text: () => `Doomscrolling is trending!`
  },
  {
    requires: 'paywalls',
    text: () => `Students worldwide are using their allowance on news!`
  },
  {
    requires: 'paywalls',
    text: () => `Billionare loves news so much, buys entire network!`
  },
  {
    requires: 'paywalls',
    text: () => `Local newspaper company gets rich off students!`
  },
  {
    requires: 'emojis',
    text: () => `Emojis are trending! What's your favorite emoji?`
  },
  {
    requires: 'emojis',
    text: () => `Generation X campaign attempts to take down emojis!`
  },
  {
    requires: 'emojis',
    text: () => `🐈`
  },
  {
    requires: 'emojis',
    text: () => `🐱`
  },
  {
    requires: 'interactive_games',
    text: () => `Gaming is trending! What's your favorite video game?`
  },
  {
    requires: 'interactive_games',
    text: () => `Blocky video game launches new update!`
  },
  {
    requires: 'interactive_games',
    text: () => `End Update confirmed? Blocky video game fans beg for dimensional update!`
  },
  {
    requires: 'interactive_games',
    text: () => `END: Endless Nonsensical Delusions`
  },
  {
    requires: 'interactive_games',
    text: () => {
      const days = Math.floor(Math.random() * (15000 - 5000 + 1)) + 5000;
      return `Man breaks computer after dying in his ${days.toLocaleString()} day long hardcore world!`;
    }
  },
  {
    requires: 'online_pets',
    text: () => `Students addicted to feeding nonexistent pets!`
  },
  {
    requires: 'online_pets',
    text: () => `Students pour thousands of pesos on useless code!`
  },
  {
    requires: 'web_browser_conversion',
    text: () => `New web browser takes the world by storm!`
  },
  {
    requires: 'engine_compatible',
    text: () => `The infinity engine grows stronger`
  },
  {
    requires: 'engine_compatible',
    text: () => `The end is near as infinity becomes countable`
  },
  {
    requires: 'engine_compatible',
    text: () => `Infinity is anything and is everything`
  },
  {
    requires: 'engine_compatible',
    text: () => `Beware the horizontal eight`
  },
  {
    requires: 'engine_compatible',
    text: () => `Infinity becomes more realistic`
  },
  // --- Wardenclyffe Upgrade-Locked Headlines ---
  {
    requires: 'radios',
    text: () => `Casino Plus! Plus! Plus!`
  },
  {
    requires: 'solar_panels',
    text: () => `Solar panels applied all over the world, Sun slowly losing its soul`
  },
  {
    requires: 'satellites',
    text: () => `First satellite deployed by news company!`
  },
  {
    requires: 'satellites',
    text: () => {
      const current = russianSatellitesCount;
      if (russianSatellitesCount < 380855) {
        russianSatellitesCount += 1;
      }
      return `Russia currently has ${current.toLocaleString()} satellites deployed!`;
    }
  },
  {
    requires: 'extra_enhanced_telecommunication',
    text: () => `People all over the world are enjoying telecommunication!`
  },
  {
    requires: 'autoquantum_computing',
    text: () => `Quantum computing ends in dividing by zero, scientists baffled!`
  },
  {
    requires: 'autoquantum_computing',
    text: () => `Scientists just create their own problems`
  },
  {
    requires: 'autoquantum_computing',
    text: () => `Mathematicians worldwide debate on whether 0⁰ equals 1 or 0!`
  },
  {
    requires: 'autoquantum_computing',
    text: () => `Twin prime number theory solved!`
  },
  {
    requires: 'autoquantum_computing',
    text: () => `Is 0/0 undefined or 0?`
  },
  {
    requires: 'autoquantum_computing',
    text: () => `Students worldwide confused as question #${randInt(1, 60)} asks you to graph a complex number ${randInt(1, 99)} - ${randInt(2, 99)}i, even though the answer is just by using a complex plane!`
  },
  {
    requires: 'autoquantum_computing',
    text: () => `Solve for x and y: x² + y² = -1`
  },
  {
    requires: 'autoquantum_computing',
    text: () => `Solve for x: x + 1 = x`
  },
  {
    requires: 'autoquantum_computing',
    text: () => `What if 6 = 7?`
  },
  {
    requires: 'true_rng',
    text: () => `Casinos can no longer cheat, causing casinos to close worldwide!`
  },
  {
    requires: 'true_rng',
    text: () => `True RNG has bankrupted hundreds of scammers`
  },
  {
    requires: 'ftl_waves',
    text: () => `"EVERYTHING IS SO FAST!!!!" remarks local`
  },
  {
    requires: 'ftl_waves',
    text: () => `"Long days seem shorter..." rambles insane press worker`
  },
  {
    requires: 'dyson_swarms',
    text: () => `The sun is a deadly laser`
  },
  {
    requires: 'dyson_swarms',
    text: () => `The sun is black as night at day`
  },
  {
    requires: 'ai_supercore',
    text: () => `"Are we sure we should be letting AI take care of our laser tech?" yaps confused paranoid futurist`
  },
  {
    requires: 'ai_supercore',
    text: () => `The matrix will definitely be coming`
  },
  // --- Building-Locked Headlines ---
  {
    requiresBuilding: 'paperboy',
    text: () => `Local kid throws newspaper directly through living room window!`
  }
];
