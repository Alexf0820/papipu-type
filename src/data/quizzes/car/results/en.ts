import type { QuizResultContent } from "@/lib/type-engine/resolveResult";

export const carResultContentEn: QuizResultContent = {
  "sports": {
    "displayName": "First-Off-the-Line Sports Car",
    "visualKey": "car-sports",
    "variations": {
      "a": {
        "body": "While everyone else is reading the instructions, you've already had a go. Now the next person has someone to say, “Try this button.”\n\nOccasionally you also supply the first spectacular flop. Even better: nobody's nervous after that."
      },
      "b": {
        "body": "The café has something new as of today. Of course you've ordered it. Three people at the next table decide what to order based on your first bite.\n\nYou make the first step look wonderfully easy."
      },
      "c": {
        "body": "When someone asks for a volunteer, your hand goes up before the question mark. The first attempt can be a little scruffy.\n\nYou know the conversation gets better the moment there's something real to try."
      }
    },
    "mottos": [
      "One lap first. Then we'll talk.",
      "My favorite sound is the starting bell.",
      "“I'd love to try that” is best served today."
    ],
    "good": {
      "typeId": "sedan",
      "reason": "You get things rolling and the Sedan knows where the finish line is. A promising start actually gets somewhere."
    },
    "bad": {
      "typeId": "camper",
      "reason": "You're ready to leave just as the Camper's kettle boils. Agree on a departure time and there's room for a cup."
    }
  },
  "suv": {
    "displayName": "Detour Scout SUV",
    "visualKey": "car-suv",
    "variations": {
      "a": {
        "body": "Other people follow the big arrow. You're squinting at the little path in the margin. Even a dead end pays for itself if you spot a tree shaped like a teapot on the way."
      },
      "b": {
        "body": "You go out for milk and come home with milk, plus news of the only bean shop in town. Your source? A corner you turned on a whim.\n\nYour errands tend to double as local reporting."
      },
      "c": {
        "body": "The usual route is blocked. While the others stop, you rotate the map. There's a suspicious note of delight in your “What about this way?”\n\nOne extra turn, one more story to take home."
      }
    },
    "mottos": [
      "The dotted line on the map is calling.",
      "There's more than one way in.",
      "“Just round that bend.” Third bend so far."
    ],
    "good": {
      "typeId": "truck",
      "reason": "You find the trail. The Kei Truck remembers decent shoes and spare laces. That's a good expedition team."
    },
    "bad": {
      "typeId": "compact",
      "reason": "“Could be a shortcut” sounds a little dodgy to someone keen to get home. Call it an expedition from the start."
    }
  },
  "minivan": {
    "displayName": "Room-for-One-More Minivan",
    "visualKey": "car-minivan",
    "variations": {
      "a": {
        "body": "Someone peeks in and asks if the table is full. You've already moved your bag. You remember a favorite snack mentioned in passing, and there's one in the shopping bag with their name on it."
      },
      "b": {
        "body": "You count heads in the group photo and notice the photographer is missing. Off you go to find a flat spot for the camera.\n\nIn your version of “everybody,” the person who took the picture counts too."
      },
      "c": {
        "body": "Two friends from different circles run into you at once. Before the silence settles, you remember they both love the same bakery.\n\nNext time you see them, they're swapping bread tips without any help."
      }
    },
    "mottos": [
      "Scoot over. We have room.",
      "Head count, then snack count.",
      "We leave when the last one's here."
    ],
    "good": {
      "typeId": "camper",
      "reason": "You gather the people and the Camper puts the kettle on. Complete strangers somehow stay for a second cup."
    },
    "bad": {
      "typeId": "sports",
      "reason": "You're checking on the last person while the Sports Car is at the starting line. Pick a signal to set off together."
    }
  },
  "compact": {
    "displayName": "Small-Gap Hatchback",
    "visualKey": "car-compact",
    "variations": {
      "a": {
        "body": "You turn up with one small bag and look remarkably untroubled. The jacket doubles as rainwear; the souvenir bag folds into a pocket.\n\nBy the end of the day, everyone's “Is that all you brought?” has answered itself."
      },
      "b": {
        "body": "Three half-used vegetables in the fridge? In your head they're already one dish. Everything gets used, one pot needs washing, and somehow you've gained half an evening."
      },
      "c": {
        "body": "Six errands become three stops with a few little circles on your list. The space you've saved stays empty on purpose.\n\nTaking your time over the ice cream flavors was part of the plan."
      }
    },
    "mottos": [
      "Travel light. That's the whole kit.",
      "Just enough room for the good stuff.",
      "Three errands, one neat loop."
    ],
    "good": {
      "typeId": "sedan",
      "reason": "The Sedan puts things in order; you trim the extra steps. Your shared itinerary actually has breathing room."
    },
    "bad": {
      "typeId": "suv",
      "reason": "Your tidy route keeps sprouting side trips around the SUV. Ask for one favorite detour and it becomes a bonus."
    }
  },
  "sedan": {
    "displayName": "Five-Minutes-Early Sedan",
    "visualKey": "car-sedan",
    "variations": {
      "a": {
        "body": "You arrive early, have a quiet minute outside the ticket gates, then appear perfectly composed at the agreed time.\n\nThat calm has a backstory. Yesterday you ruled out a station with almost exactly the same name."
      },
      "b": {
        "body": "No signal just as the booking email is needed. Your photo roll holds a screenshot from yesterday. You flash it and put it away.\n\nThe rest of the group never even realizes there was a problem."
      },
      "c": {
        "body": "Your careful timing has a delicious reason. Nobody wants to arrive five minutes after the last pudding sells out. Once dessert is secured, you can take the window seat and eat it very, very slowly."
      }
    },
    "mottos": [
      "Five minutes early buys a lot of calm.",
      "Check it once. Then relax.",
      "The ticket home is already in my pocket."
    ],
    "good": {
      "typeId": "sports",
      "reason": "The Sports Car provides the spark; you work out the landing. An impulsive start turns into an excellent day trip."
    },
    "bad": {
      "typeId": "convertible",
      "reason": "A minute-by-minute plan can pinch when the Convertible wants to stay for the last chorus. Leave a song-sized gap."
    }
  },
  "convertible": {
    "displayName": "Top-Down Convertible",
    "visualKey": "car-convertible",
    "variations": {
      "a": {
        "body": "The sea comes into view exactly as the chorus hits. Trip made. You remember how a day felt as clearly as what you did.\n\nThere's a good chance your laugh is on everyone else's video."
      },
      "b": {
        "body": "There's an awkward silence until you spot a cloud shaped like a dumpling. One friend snorts. That's all it takes.\n\nYou seem to know exactly which window to open when a room gets stuffy."
      },
      "c": {
        "body": "Back home, the finest photo isn't the famous landmark. It's your friend's hat turning inside out.\n\nYour favorite moments tend to live just outside the edges of the itinerary."
      }
    },
    "mottos": [
      "Blue sky. New plan.",
      "This view needs this song.",
      "There's a seat for the breeze."
    ],
    "good": {
      "typeId": "suv",
      "reason": "The SUV finds an unfamiliar road. You give it a theme tune. The places you got lost together are the ones you remember."
    },
    "bad": {
      "typeId": "sedan",
      "reason": "One more minute of sunset meets ten minutes until the booking. A window seat on the way back makes room for both."
    }
  },
  "camper": {
    "displayName": "Kettle-On Camper RV",
    "visualKey": "car-camper",
    "variations": {
      "a": {
        "body": "Before taking in the view, you adjust the chair by a few degrees. Room for a cup and a little afternoon breeze can turn a corner of a car park into the best seat in town.\n\nThere's a reason your guests' “just five minutes” becomes an hour."
      },
      "b": {
        "body": "Out of your travel bag comes a mug no hotel would supply: your own. That familiar first cup makes even an unfamiliar morning feel right.\n\nYou have a knack for packing a little bit of home."
      },
      "c": {
        "body": "You pass a little tea to a friend already headed for the next sight. “Oh, you can hear the river here.” Down comes the backpack.\n\nYour break just added a stop worth remembering."
      }
    },
    "mottos": [
      "This looks like today's living room.",
      "Good views deserve a second cup.",
      "We'll pack up after tea."
    ],
    "good": {
      "typeId": "minivan",
      "reason": "Set out a cup for each person the Minivan brings. Pretty soon, your corner is the official meeting place."
    },
    "bad": {
      "typeId": "sports",
      "reason": "You're pouring a refill as the Sports Car laces up. Let them go for a little spin; the tea will be perfect when they're back."
    }
  },
  "truck": {
    "displayName": "Can-Do Kei Truck",
    "visualKey": "car-truck",
    "variations": {
      "a": {
        "body": "Someone asks how to move a box. Your answer includes where to set it down. No grand speech, but the box gets moved and the wobbly shelf beside it gets leveled too.\n\nThings work a little better wherever you've been."
      },
      "b": {
        "body": "At the festival setup, people learn “the one with the tape” before they learn your name. You rather like the title. It makes you easy to find when a cardboard castle starts falling apart."
      },
      "c": {
        "body": "Folding chairs start to clatter and your sleeves are already rolled up. The stories about how heavy it all was can wait until the last box is down.\n\nA quiet “That really helped” is precisely your kind of fuel."
      }
    },
    "mottos": [
      "I can carry that. And lend a hand.",
      "My toolbox does the introductions.",
      "My cue is usually “Got a second?”"
    ],
    "good": {
      "typeId": "compact",
      "reason": "The Hatchback packs it small. You carry it in one go. That's enough time saved for ice cream on the way home."
    },
    "bad": {
      "typeId": "minivan",
      "reason": "Two people saying yes to favors can produce an endless last box. Put one of you in charge of calling a break."
    }
  }
};
