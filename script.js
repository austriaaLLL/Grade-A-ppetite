/* ==========================================================================
   STORY SCRIPT DATA
   Edit SCENES below to add/remove backgrounds, sprites, dialogue, choices,
   and order-dependent endings.
   ========================================================================== */
const SCENES = {
  // 1. Opening scene 
  intro: [
    {
      bg: "assets/bgs/phone.jpg",
      centered: true,
      speaker: "MC",
      text: "The phone screen lit up: 12:49 AM.",
      characters: []
    },
    {
      bg: "assets/bgs/lowered-b-phone.jpg",
      centered: true,
      speaker: "MC",
      text: "I winced, dragging my thumb across the screen to lower the brightness.\n\n" +
        "We'd left the city limits nearly four hours ago. Four hours of pitch-black highway, " +
        "no cell reception, and a driver who hadn't uttered a single word since we crossed the regional border.",
      characters: []
    },
    {
      bg: "assets/bgs/intro-bg.jpg",
      centered: true,
      speaker: "MC",
      text: "My parents called it an... “opportunity.”",
      characters: []
    },
    {
      bg: "assets/bgs/intro-bg.jpg",
      centered: true,
      speaker: "MC",
      text: "A prestigious international academy, tucked away somewhere in the Russian interior. " +
      "Supposedly, far enough from home to escape the noise, the investigations, " + 
      "and the rather unfortunate fallout of whatever financial empire they'd managed to implode.",
      characters: []
    },
    {
      bg: "assets/bgs/msu.jpg",
      centered: true,
      speaker: "MC",
      text: "Midas State University.",
      characters: []
    },
    {
      bg: "assets/bgs/msu.jpg",
      centered: true,
      speaker: "MC",
      text: "A world-class institution for the children of politicians, tech barons, and cross-border grifters. " +
      "A convenient little holding pen for heirs who'd become liabilities.",
      characters: []
    },
    {
      bg: "assets/bgs/msu.jpg",
      centered: true,
      speaker: "MC",
      text: "And now, apparently, I was one of them.",
      characters: []
    },
    {
      bg: "assets/bgs/intro-bg.jpg",
      centered: true,
      speaker: "MC",
      text: "“...time to head inside.”",
      characters: [],
      nextScene: "inmsu"
    }
  ],

  // 2. Hallway
  inmsu: [
    {
      bg: "assets/bgs/hallway.jpg",
      centered: true,
      speaker: "MC",
      text: "I hauled my luggage through the towering entrance, the heavy double doors shutting behind me with a soft, weighted thud.",
      characters: []
    },
    {
      bg: "assets/bgs/hallway.jpg",
      centered: true,
      speaker: "MC",
      text: "Inside was just as extravagant. " +
      "A grand, silent hall bathed in soft yellow light, with polished floors and brass signs mounted along pristine walls.",
      characters: []
    },
    {
      bg: "assets/bgs/stairway.jpg",
      centered: true,
      speaker: "MC",
      text: "After a minute of wandering, I eventually came across a staircase. I stopped to read the sign.",
      characters: [],
      nextScene: "hub"
    },
  ],

 // 3. Choices
  hub: [
    {
      type: "choice",
      bg: "assets/bgs/stairway.jpg",
      prompt: "Where to?",
      options: [
        { id: "cafeteria", 
          label: "↑ UPSTAIRS | Cafeteria / Mess Hall",
          targetScene: "cafeteria" 
        },
        { id: "dorms", 
          label: "↓ DOWNSTAIRS | Student Dormitories & Residential Quarters", 
          lockedLabel: "Go to the Restrooms first!",
          requires: ["cafeteria", "bathroom"],
          targetScene: "dorms" 
        },
        { id: "bathroom",
          label: "← BEHIND | Restrooms & Facilities",
          lockedLabel: "Go to the Cafeteria first!",
          requires: "cafeteria", 
          targetScene: "bathroom" }
      ],
      onCompleteScene: "ending_mc"
    }
  ],

  // 4. Cafeteria scene
  cafeteria: [
    {
      bg: "assets/bgs/hallway.jpg",
      centered: true,
      speaker: "MC",
      text: "The dormitories seemed like the sensible option. So did finding the principal's office, if I could even locate it at this hour" +
      "...But maybe I could grab something to eat first and ask one of the staff members for directions.",
      characters: []
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "The cafeteria was massive.",
      characters: []
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "White linen tables, brass fixtures, and enormous chandeliers stretched across the otherwise deserted hall. " +
      "Aside from the staff behind the counter, the only people around were three students gathered near a window.",
      characters: [
        { src: "assets/sprites/penelope/pen-default.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-blank.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf.png", x: "68%", scale: 0.55, active: false }
      ]
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "I kept my head down and made my way to the counter, ordering a simple sandwich from the rather sleepy cafeteria worker. " +
      "Still, I couldn't help sneaking a few glances at the group.",
      characters: [
        { src: "assets/sprites/penelope/pen-default.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-smug.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf.png", x: "68%", scale: 0.55, active: false }
      ]
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "While the cafeteria worker wrapped my sandwich, a voice suddenly BOOMED across the otherwise silent hall.",
      characters: [
        { src: "assets/sprites/penelope/pen-default.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-proud-mo.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf.png", x: "68%", scale: 0.55, active: false }
      ]
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      speaker: "LACIO",
      text: "“Hee-uh, babygirl! You, me, sitting on a tree, K-I-S-S-I-N-G! " +
      "What me's tryna say is... you, I, we should get togetheh! " +
      "I'm rich and ripe! The money isn't mine, obviously, 'cause, uh... eh-heh. I'm still jobless...”",
      characters: [
        { src: "assets/sprites/penelope/pen-red-s.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-smug.png", x: "48%", scale: 1.05, active: true },
        { src: "assets/sprites/amane/ama-uf.png", x: "68%", scale: 0.55, active: false }
      ]
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      text: "The ash-blonde boy was puffing out his chest in front of the blonde girl, striking what one could only assume he considered a charming pose.",
      characters: [
        { src: "assets/sprites/penelope/pen-red-s.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-smug-rarm.png", x: "48%", scale: 1.05, active: true },
        { src: "assets/sprites/amane/ama-lu.png", x: "68%", scale: 0.55, active: false }
      ]
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      speaker: "LACIO",
      text: "“STILL! I've got a great sense of humor, am drop-dead gorgeous—I mean, just LOOK at my irresistible swimmer's body! " +
      "I'm also super smart 'cause I can play chess! Hehehe... " +
      "And I've got this body 'cause I'm a swimmer! I'm a flat six-footer, too!”",
      characters: [
        { src: "assets/sprites/penelope/pen-red-s.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-smug-rarm.png", x: "48%", scale: 1.05, active: true },
        { src: "assets/sprites/amane/ama-lu.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      text: "The blonde girl didn't move an inch. If anything, her expression seemed to sour with every passing second.",
      characters: [
        { src: "assets/sprites/penelope/pen-red-s.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-proud-mc.png", x: "48%", scale: 1.05, active: true },
        { src: "assets/sprites/amane/ama-lu.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      speaker: "LACIO",
      text: "“I'm super honest, too! The most honest person you'll ever meet, so ya know I'm treating you right! " +
      "Lacio Dolmer is the most perfectest boyfriend. Date me, Penelope!”",
      characters: [
        { src: "assets/sprites/penelope/pen-red-s.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-proud-mo.png", x: "48%", scale: 1.05, active: true },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      speaker: "PENELOPE",
      text: "“Lacio. You are getting cafeteria grime on my shoes. Back away, or I will push you.”",
      characters: [
        { src: "assets/sprites/penelope/pen-red-mo.png", x: "18%", scale: 0.95, active: true },
        { src: "assets/sprites/lacio/lacio-silencio.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      speaker: "PENELOPE",
      text: "“I am the student council president, not a daycare worker for unemployed man-children.”",
      characters: [
        { src: "assets/sprites/penelope/pen-default.png", x: "18%", scale: 0.95, active: true },
        { src: "assets/sprites/lacio/lacio-silencio.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      speaker: "LACIO",
      text: "“But Penelope—!”",
      characters: [
        { src: "assets/sprites/penelope/pen-red-s.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-scared.png", x: "48%", scale: 1.05, active: true },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      speaker: "PENELOPE",
      text: "“I would rather go blind than date you, Dolmer. Now move.”",
      characters: [
        { src: "assets/sprites/penelope/pen-ecg-mo.png", x: "18%", scale: 0.95, active: true },
        { src: "assets/sprites/lacio/lacio-scared.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      text: "Penelope folded her gloved hands in front of her, flicking imaginary dust off her sleeve. " +
      "Lacio's shoulders slumped like a popped balloon.",
      characters: [
        { src: "assets/sprites/penelope/pen-default.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-silencio.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "I retrieved my sandwich from the counter and took a cautious bite, slowly backing toward the exit.",
      characters: [
        { src: "assets/sprites/penelope/pen-eog-mo.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-silencio.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "“Okay. Note to self: Avoid Lacio Dolmer at all costs. Hopefully, none of them noticed me—”",
      characters: [
        { src: "assets/sprites/penelope/pen-red-s.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-silencio.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      speaker: "MC",
      text: "“Oh, no. Oh, nonono.”",
      characters: [
        { src: "assets/sprites/penelope/pen-ci.png", x: "18%", scale: 0.95, active: true },
        { src: "assets/sprites/lacio/lacio-blank.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "Penelope's eyes flickered over Lacio's shoulder. Her cool, indifferent gaze met mine. And, " +
      "to my absolute horror, her face visibly lit up with interest.",
      characters: [
        { src: "assets/sprites/penelope/pen-cs.png", x: "18%", scale: 0.95, active: true },
        { src: "assets/sprites/lacio/lacio-blank.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "“NOPE! Nope. No. Absolutely not.”",
      characters: [
        { src: "assets/sprites/penelope/pen-cs.png", x: "18%", scale: 0.95, active: true },
        { src: "assets/sprites/lacio/lacio-blank.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "I whipped around and hurried down the stairs as fast as my legs—and heavy luggage—would allow.",
      characters: [
        { src: "assets/sprites/penelope/pen-cs.png", x: "18%", scale: 0.95, active: false },
        { src: "assets/sprites/lacio/lacio-blank.png", x: "48%", scale: 1.05, active: false },
        { src: "assets/sprites/amane/ama-uf-ew.png", x: "68%", scale: 0.55, active: false }
      ],
    },
    {
      bg: "assets/bgs/cafeteria.jpg",
      centered: true,
      speaker: "MC",
      text: "“Great. Maybe I should visit the bathrooms first and collect myself... Ugh! " +
      "I completely forgot to ask the staff where the principal's office was.”",
      characters: [
      ],
      nextScene: "hub"
    }
  ],

  // 5. Restrooms scene
  bathroom: [
    {
      bg: "assets/bgs/hallway.jpg",
      centered: true,
      speaker: "MC",
      text: "I dragged my luggage down the staircase, my boots clicking against the polished floorboards. " +
      "Following the gleaming brass signage, I backtracked through the corridor I'd passed earlier.",
      characters: []
    },
    {
      bg: "assets/bgs/hallway.jpg",
      centered: true,
      speaker: "MC",
      text: "The sign had promised restrooms. And after four hours in the back of a silent car, " +
      "a sink and a mirror sounded like a pretty good pit stop before whatever administrative nightmare awaited me.",
      characters: []
    },
    {
      bg: "assets/bgs/bathroom.png",
      centered: true,
      speaker: "MC",
      text: "Given the absurd wealth radiating from every corner of this institution—seriously, " +
      "they had UNDERFLOOR HEATING UNDER THE DRIVEWAY—you'd think they could afford separate facilities for every gender under the sun.",
      characters: []
    },
    {
      bg: "assets/bgs/bathroom.png",
      centered: true,
      speaker: "MC",
      text: "But whatever.",
      characters: []
    },
    {
      bg: "assets/bgs/bathroom.png",
      centered: true,
      speaker: "MC",
      text: "Elite borders, modern choices.",
      characters: []
    },
    {
      bg: "assets/bgs/bathroom.png",
      centered: true,
      speaker: "MC",
      text: "I'd assumed the place would be empty at past one in the morning. Apparently not. " +
      "Two muffled male voices rumbled from the sink area.",
      characters: [
        { src: "assets/sprites/sebastian/seb-eor-mo.png", x: "80%", scale: 1.05, active: false },
        { src: "assets/sprites/juanito/jua-me-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      centered: true,
      speaker: "MC",
      text: "Not particularly interested in attracting any more attention after my little eye-contact incident upstairs, " +
      "I hurried into an empty stall and locked the heavy oak door. A quick pit stop. Nothing more.",
      characters: [
        { src: "assets/sprites/sebastian/seb-me-mc.png", x: "80%", scale: 1.05, active: false },
        { src: "assets/sprites/juanito/jua-me-mo.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      centered: true,
      speaker: "MC",
      text: "Once I was finished, I stepped back out to wash my hands. That's when I got a better look at the two students.",
      characters: [
         { src: "assets/sprites/sebastian/seb-me-mc.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "MC",
      text: "I turned on the warm tap, pumping a dollop of scented soap into my hands.",
      characters: [
         { src: "assets/sprites/sebastian/seb-me-mc.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mo.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      centered: true,
      speaker: "MC",
      text: "Should I ask them where the principal's office was? ...fuck it. I need directions. They're right there.",
      characters: [
         { src: "assets/sprites/sebastian/seb-me-mc.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mo.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "MC",
      text: "Before I could open my mouth, the mullet-haired boy aggressively yanks at his violet tie.",
      characters: [
         { src: "assets/sprites/sebastian/seb-lu.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mo.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "SEBASTIAN",
      text: "“Bro! I swear to actual fu—! If this tie ends up three inches too short ONE MORE TIME, I'm burning this entire school down!”",
      characters: [
         { src: "assets/sprites/sebastian/seb-me-r.png", x: "80%", scale: 1.05, active: true },
         { src: "assets/sprites/juanito/jua-me-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      text: "His companion burst into a wheezing, breathless laugh, one hand resting against his own perfectly knotted tie.",
      characters: [
         { src: "assets/sprites/sebastian/seb-lu.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-lc-mc.png", x: "55%", scale: 1.055, active: true }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "JUANITO III",
      text: "“You's been at it for ten-somethin' minutes now! Ya run a whole stock portfolio, but can't tie ah piece of silk?? " +
      "Ya look lik'a whole clown, Seb!”",
      characters: [
         { src: "assets/sprites/sebastian/seb-me-mc.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-mc.png", x: "55%", scale: 1.055, active: true }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "SEBASTIAN",
      text: "“Shut up and help me before I fold you in half, Juanito.”",
      characters: [
         { src: "assets/sprites/sebastian/seb-eob-mo.png", x: "80%", scale: 1.05, active: true },
         { src: "assets/sprites/juanito/jua-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "JUANITO III",
      text: "“Nahh... 'm enjoyin' the view.”",
      characters: [
         { src: "assets/sprites/sebastian/seb-me-mc.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-mc.png", x: "55%", scale: 1.055, active: true }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      text: "Juanito crosses his arms, leaning back against the marble vanity with a smug little grin.",
      characters: [
         { src: "assets/sprites/sebastian/seb-lu.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "JUANITO III",
      text: "“Street menace struggles'n with school uni. Hah! Tragic!”",
      characters: [
         { src: "assets/sprites/sebastian/seb-lu.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mo.png", x: "55%", scale: 1.055, active: true }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      text: "He turned back toward the mirror, adjusting his collar and admiring his own reflection. " +
      "'Seb', meanwhile, looked ready to declare war on the unfortunate piece of silk still tangled around his neck.",
      characters: [
         { src: "assets/sprites/sebastian/seb-lu.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "MC",
      text: "I cleared my throat, shifting my grip on my luggage.",
      characters: [
         { src: "assets/sprites/sebastian/seb-lu.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      centered: true,
      speaker: "MC",
      text: "...Well. Here goes nothing.",
      characters: [
         { src: "assets/sprites/sebastian/seb-lu.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "MC",
      text: "“...Hey. Do either of you know where the principal's office is?”",
      characters: [
         { src: "assets/sprites/sebastian/seb-lu.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      text: "The mullet-haired boy didn't even turn around. Instead, he scoffed, his ocean-blue eyes meeting mine through the mirror.",
      characters: [
         { src: "assets/sprites/sebastian/seb-me-mc.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-me-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "SEBASTIAN",
      text: "“Do I look like a freaking mall directory to you? Get lost.”",
      characters: [
         { src: "assets/sprites/sebastian/seb-ecr-mo.png", x: "80%", scale: 1.05, active: true },
         { src: "assets/sprites/juanito/jua-lc-mc.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      text: "Juanito didn't bother looking away from his reflection either. Though the feline grin on his face widened just a little.",
      characters: [
         { src: "assets/sprites/sebastian/seb-lu.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-eo-mo.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "JUANITO III",
      text: "“Down da hall, tale a left 'n take da stairs down. Walk fast, fresh meat, " +
      "befo' mah boy here decides to use ya face as a punchin' bag.”",
      characters: [
         { src: "assets/sprites/sebastian/seb-me-mc.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-eo-mo.png", x: "55%", scale: 1.055, active: true }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "MC",
      text: "I held my breath, taking a careful step backward.",
      characters: []
    },
    {
      bg: "assets/bgs/bathroom.png",
      speaker: "MC",
      text: "“Right... Thanks.”",
      characters: [
         { src: "assets/sprites/sebastian/seb-me-mc.png", x: "80%", scale: 1.05, active: false },
         { src: "assets/sprites/juanito/jua-eo-mo.png", x: "55%", scale: 1.055, active: false }
      ]
    },
    {
      bg: "assets/bgs/bathroom.png",
      centered: true,
      speaker: "MC",
      text: "Without waiting for 'Seb' to add anything, I grabbed my luggage and made a quick, quiet exit. " +
      "Preferably before the 'street menace' decided to take his frustration out on me.",
      characters: [],
      nextScene: "hub"
    },
  ],

   // 6 Katyanable bump
  dorms: [
     {
      bg: "assets/bgs/dorms.jpg",
      centered: true,
      speaker: "MC",
      text: "Finally! A quiet hallwa—",
      characters: []
     },
     {
      bg: "assets/bgs/dorms.jpg",
      speaker: "MC",
      text: "Oof!",
      characters: [
         { src: "assets/sprites/katya/kat-default.png", x: "50%", scale: 1.10, active: false }
      ]
     },
     {
      bg: "assets/bgs/dorms.jpg",
      speaker: "KATYA",
      text: "...You look lost. And fragile. Tender.",
      characters: [
         { src: "assets/sprites/katya/kat-eob-mo.png", x: "50%", scale: 1.10, active: true }
      ]
     },
     {
      bg: "assets/bgs/dorms.jpg",
      speaker: "MC",
      text: "E-excuse me?",
      characters: [
         { src: "assets/sprites/katya/kat-eob-mc.png", x: "50%", scale: 1.10, active: false }
      ]
     },
     {
      bg: "assets/bgs/dorms.jpg",
      speaker: "KATYA",
      text: "Office is at the other end of the hall. Turn left at the busted vending machine.",
      characters: [
         { src: "assets/sprites/katya/kat-ecb-mo.png", x: "50%", scale: 1.10, active: true }
      ]
     },
     {
      bg: "assets/bgs/dorms.jpg",
      speaker: "MC",
      text: "Right. Thanks. Did you just get out of the pool? You're... soaked.",
      characters: [
         { src: "assets/sprites/katya/kat-eob-mc.png", x: "50%", scale: 1.10, active: false }
      ]
     },
     {
      bg: "assets/bgs/dorms.jpg",
      speaker: "KATYA",
      text: "Brazilian Jiu-Jitsu training. Have to keep jaw and grip strong. Never know " +
         "what you need to tear into.",
      characters: [
         { src: "assets/sprites/katya/kat-eob-mo.png", x: "50%", scale: 1.10, active: true }
      ]
     },
     {
      bg: "assets/bgs/dorms.jpg",
      speaker: "MC",
      text: "O-kayyy, er, good workout.",
      characters: [
         { src: "assets/sprites/katya/kat-eob-mc.png", x: "50%", scale: 1.10, active: false }
      ]
     },
     {
      bg: "assets/bgs/dorms.jpg",
      speaker: "MC",
      text: "Quite. I have a big appetite today. Welcome to Midas State University!",
      characters: [
         { src: "assets/sprites/katya/kat-ecb-mo.png", x: "50%", scale: 1.10, active: true }
      ]
     },
     {
      bg: "assets/bgs/dorms.jpg",
      centered: true,
      speaker: "MC",
      text: "Appetite? Weird way to word things... whatever. Now I just need to find the principal's office.",
      characters: []
     }
  ],

  // unused... don't scrap tho
  ending_mc: [
    {
      type: "ending",
      bg: "assets/bgs/cafeteria.jpg",
      speaker: "MC",
      characters: [],
      orderLines: {
        "cafeteria->courtyard": "“Starting in the cafeteria and ending by the snowy gates... yeah, that felt right.”",
        "courtyard->cafeteria": "“Checking the courtyard first before walking into that cafeteria chaos—definitely a choice.”",
        "default": "“Well, that's everything covered for now.”"
      }
    }
  ]
};

/* ==========================================================================
   GAME ENGINE STATE n LOGIC
   ========================================================================== */
let currentSceneKey = "intro";
let currentStepIndex = 0;
let currentBg = "";
let visitedOptionIds = new Set();
let visitOrder = [];
let activeChoiceStep = null;
let dialogueHistory = [];
let isUiHidden = false;
let isMenuMode = false;
let isTransitioning = false;
let saveRevertTimer = null;

const SAVE_KEY = "grade_a_appetite_save";
const FADE_DURATION_MS = 450;

const SAVE_ICON_SVG = `
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
    <path d="M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/>
  </svg>
`;

// DOM Elements
const screens = {
  title: document.getElementById("screen-title"),
  game: document.getElementById("screen-game"),
  continue: document.getElementById("screen-continue"),
  cutscenes: document.getElementById("screen-cutscenes"),
  credits: document.getElementById("screen-credits")
};

const bgLayer = document.getElementById("bg-layer");
const charLayer = document.getElementById("character-layer");
const sceneFader = document.getElementById("scene-fader");
const dialogueWrapper = document.getElementById("dialogue-wrapper");
const speakerBox = document.getElementById("speaker-box");
const dialogueText = document.getElementById("dialogue-text");
const gameUi = document.getElementById("game-ui");
const unhideShield = document.getElementById("unhide-shield");
const btnSaveMenu = document.getElementById("btn-save-menu");
const modalLog = document.getElementById("modal-log");
const logContent = document.getElementById("log-content");
const endOverlay = document.getElementById("end-overlay");
const choiceOverlay = document.getElementById("choice-overlay");
const choicePrompt = document.getElementById("choice-prompt");
const choiceButtons = document.getElementById("choice-buttons");

function showScreen(screenName) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[screenName].classList.add("active");
}

function renderCharacters(characters = []) {
  charLayer.innerHTML = "";
  characters.forEach((char) => {
    const img = document.createElement("img");
    img.src = char.src;
    img.className = "char-sprite" + (char.active === false ? " dimmed" : "");
    img.style.left = char.x || "50%";
    img.style.transform = `translateX(-50%) scale(${char.scale || 1})`;
    img.style.transformOrigin = "bottom center";
    charLayer.appendChild(img);
  });
}

function recordLog(speaker, text) {
  dialogueHistory.push({
    speaker: speaker || "Narrator",
    text
  });
}

// Helper to check if an option's `requires` condition is met
function isOptionLocked(opt) {
  if (!opt.requires) return false;
  if (Array.isArray(opt.requires)) {
    return !opt.requires.every((reqId) => visitedOptionIds.has(reqId));
  }
  return !visitedOptionIds.has(opt.requires);
}

function openChoiceStep(step) {
  activeChoiceStep = step;
  dialogueWrapper.classList.add("hidden");

  const remainingOptions = (step.options || []).filter((opt) => !visitedOptionIds.has(opt.id));

  if (remainingOptions.length === 0) {
    choiceOverlay.classList.add("hidden");
    activeChoiceStep = null;
    if (step.onCompleteScene) {
      goToScene(step.onCompleteScene, 0, true);
    } else {
      triggerEndOfDemo();
    }
    return;
  }

  choicePrompt.textContent = step.prompt || "Choose where to go:";
  choiceButtons.innerHTML = "";

  remainingOptions.forEach((opt) => {
    const locked = isOptionLocked(opt);
    const btn = document.createElement("button");
    btn.className = "menu-btn" + (locked ? " locked-choice" : "");
    btn.disabled = locked;
    btn.textContent = locked ? (opt.lockedLabel || `🔒 ${opt.label}`) : opt.label;

    if (!locked) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (isTransitioning) return;
        visitedOptionIds.add(opt.id);
        visitOrder.push(opt.id);
        choiceOverlay.classList.add("hidden");
        activeChoiceStep = null;
        goToScene(opt.targetScene, 0, true);
      });
    }

    choiceButtons.appendChild(btn);
  });

  choiceOverlay.classList.remove("hidden");
}

function goToScene(sceneKey, stepIndex = 0, forceFade = false) {
  if (!SCENES[sceneKey]) {
    triggerEndOfDemo();
    return;
  }
  const sceneChanged = sceneKey !== currentSceneKey;
  currentSceneKey = sceneKey;
  currentStepIndex = stepIndex;
  renderStep(forceFade || sceneChanged);
}

function applyStepContent(step) {
  if (step.bg) {
    currentBg = step.bg;
    bgLayer.style.backgroundImage = `url('${step.bg}')`;
  }

  renderCharacters(step.characters || []);

  if (step.type === "choice") {
    openChoiceStep(step);
    return;
  }

  if (step.type === "ending") {
    choiceOverlay.classList.add("hidden");
    dialogueWrapper.classList.remove("hidden");
    dialogueWrapper.classList.remove("centered");

    const orderKey = visitOrder.join("->");
    const line =
      (step.orderLines && (step.orderLines[orderKey] || step.orderLines.default)) ||
      "“That's all for now.”";

    speakerBox.textContent = step.speaker || "MC";
    speakerBox.classList.remove("hidden");
    dialogueText.textContent = line;
    recordLog(step.speaker || "MC", line);
    return;
  }

  choiceOverlay.classList.add("hidden");
  dialogueWrapper.classList.remove("hidden");
  dialogueWrapper.classList.toggle("centered", Boolean(step.centered));

  if (step.speaker && step.speaker.trim() !== "") {
    speakerBox.textContent = step.speaker;
    speakerBox.classList.remove("hidden");
  } else {
    speakerBox.classList.add("hidden");
  }

  dialogueText.textContent = step.text;
  recordLog(step.speaker || "Narrator", step.text);
}

function renderStep(forceFade = false) {
  const scene = SCENES[currentSceneKey];
  const step = scene && scene[currentStepIndex];

  if (!step) {
    triggerEndOfDemo();
    return;
  }

  const bgChanged = Boolean(step.bg && step.bg !== currentBg);
  const shouldFade = forceFade || bgChanged;

  if (!shouldFade) {
    applyStepContent(step);
    return;
  }

  isTransitioning = true;
  dialogueWrapper.classList.add("hidden");
  choiceOverlay.classList.add("hidden");
  sceneFader.classList.add("fade-in");

  setTimeout(() => {
    applyStepContent(step);
    requestAnimationFrame(() => {
      sceneFader.classList.remove("fade-in");
      setTimeout(() => {
        isTransitioning = false;
      }, FADE_DURATION_MS);
    });
  }, FADE_DURATION_MS);
}

function advanceDialogue() {
  if (
    isUiHidden ||
    isTransitioning ||
    activeChoiceStep ||
    !modalLog.classList.contains("hidden") ||
    !endOverlay.classList.contains("hidden")
  ) {
    return;
  }

  const scene = SCENES[currentSceneKey];
  const step = scene && scene[currentStepIndex];
  if (!step) {
    triggerEndOfDemo();
    return;
  }

  if (step.type === "ending") {
    triggerEndOfDemo();
    return;
  }

  if (step.nextScene) {
    goToScene(step.nextScene, 0, true);
  } else if (currentStepIndex + 1 < scene.length) {
    currentStepIndex++;
    renderStep(false);
  } else {
    triggerEndOfDemo();
  }
}

function startGame(saveObj = null) {
  dialogueHistory = [];
  visitedOptionIds = new Set(saveObj?.visitedOptionIds || []);
  visitOrder = [...(saveObj?.visitOrder || [])];
  activeChoiceStep = null;
  currentBg = "";
  isTransitioning = false;
  sceneFader.classList.remove("fade-in");

  resetSaveButton();
  hideEndOverlay();
  setUiHidden(false);
  showScreen("game");

  goToScene(saveObj?.sceneKey || "intro", saveObj?.stepIndex || 0, true);
}

function saveProgress() {
  const saveData = {
    sceneKey: currentSceneKey,
    stepIndex: currentStepIndex,
    visitedOptionIds: [...visitedOptionIds],
    visitOrder: [...visitOrder],
    timestamp: new Date().toLocaleString()
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));

  isMenuMode = true;
  btnSaveMenu.innerHTML = "menu";
  btnSaveMenu.title = "Return to Title Screen";

  clearTimeout(saveRevertTimer);
  saveRevertTimer = setTimeout(() => {
    resetSaveButton();
  }, 15000);
}

function resetSaveButton() {
  isMenuMode = false;
  clearTimeout(saveRevertTimer);
  btnSaveMenu.innerHTML = SAVE_ICON_SVG;
  btnSaveMenu.title = "Save Game";
}

function setUiHidden(hide) {
  isUiHidden = hide;
  if (hide) {
    gameUi.classList.add("hidden");
    unhideShield.classList.remove("hidden");
  } else {
    gameUi.classList.remove("hidden");
    unhideShield.classList.add("hidden");
  }
}

function triggerEndOfDemo() {
  choiceOverlay.classList.add("hidden");
  endOverlay.classList.remove("hidden");
  requestAnimationFrame(() => {
    endOverlay.classList.add("visible");
  });
}

function hideEndOverlay() {
  endOverlay.classList.remove("visible");
  endOverlay.classList.add("hidden");
}

/* ================= EVENT LISTENERS ================= */

document.getElementById("btn-new-game").addEventListener("click", () => startGame(null));

document.getElementById("btn-continue").addEventListener("click", () => {
  const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
  const info = document.getElementById("save-slot-info");
  const loadBtn = document.getElementById("btn-load-save");

  if (saved) {
    info.textContent = `Scene: ${saved.sceneKey} (Line ${saved.stepIndex + 1}) — ${saved.timestamp}`;
    loadBtn.disabled = false;
  } else {
    info.textContent = "No save data found.";
    loadBtn.disabled = true;
  }
  showScreen("continue");
});

document.getElementById("btn-load-save").addEventListener("click", () => {
  const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (saved) {
    startGame(saved);
  }
});

document.getElementById("btn-cutscenes").addEventListener("click", () => showScreen("cutscenes"));
document.getElementById("btn-credits").addEventListener("click", () => showScreen("credits"));

document.querySelectorAll(".btn-back-title").forEach((btn) => {
  btn.addEventListener("click", () => showScreen("title"));
});

dialogueWrapper.addEventListener("click", advanceDialogue);

btnSaveMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!isMenuMode) {
    saveProgress();
  } else {
    resetSaveButton();
    showScreen("title");
  }
});

document.getElementById("btn-hide-ui").addEventListener("click", (e) => {
  e.stopPropagation();
  setUiHidden(true);
});

unhideShield.addEventListener("click", (e) => {
  e.stopPropagation();
  setUiHidden(false);
});

window.addEventListener("keydown", (e) => {
  if (!screens.game.classList.contains("active")) return;

  if (isUiHidden) {
    e.preventDefault();
    setUiHidden(false);
    return;
  }

  if ((e.key === " " || e.key === "Enter") && modalLog.classList.contains("hidden") && !activeChoiceStep) {
    e.preventDefault();
    advanceDialogue();
  }
});

document.getElementById("btn-log").addEventListener("click", (e) => {
  e.stopPropagation();
  logContent.innerHTML = dialogueHistory
    .map((entry) => `<div class="log-entry"><strong>${entry.speaker}</strong><span>${entry.text}</span></div>`)
    .join("");
  modalLog.classList.remove("hidden");
  logContent.scrollTop = logContent.scrollHeight;
});

document.getElementById("btn-close-log").addEventListener("click", () => {
  modalLog.classList.add("hidden");
});

document.getElementById("btn-end-save-home").addEventListener("click", () => {
  localStorage.setItem(
    SAVE_KEY,
    JSON.stringify({
      sceneKey: currentSceneKey,
      stepIndex: currentStepIndex,
      visitedOptionIds: [...visitedOptionIds],
      visitOrder: [...visitOrder],
      timestamp: new Date().toLocaleString()
    })
  );
  hideEndOverlay();
  resetSaveButton();
  showScreen("title");
});

document.getElementById("btn-end-replay").addEventListener("click", () => {
  startGame(null);
});
