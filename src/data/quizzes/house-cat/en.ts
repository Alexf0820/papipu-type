import { createHouseCatQuiz, type HouseCatText } from "./definition";

const HOUSE_CAT_TEXT_EN: HouseCatText = {
  "title": "What Kind of House Cat Would You Be?",
  "questions": {
    "q01": {
      "text": "Your friends are eating breakfast in total silence. What do you do?",
      "choices": {
        "a": "Draw eyebrows on my toast in jam and hold it up",
        "b": "Ask the sleepiest face at the table how they slept",
        "c": "Open the mystery jar and try a little",
        "d": "Watch everyone build their very different pieces of toast"
      }
    },
    "q02": {
      "text": "The alarm goes off. You have twenty minutes to spare.",
      "choices": {
        "a": "Stretch my feet into the cool side of the bed",
        "b": "Suddenly I need a bakery run. Shoes on!",
        "c": "Make tea and sit with it until the steam settles",
        "d": "Tuck a friend's favorite sweets into my bag"
      }
    },
    "q03": {
      "text": "Someone texts the group, “Anyone awake?”",
      "choices": {
        "a": "Text right back. “I'm here. What's up?”",
        "b": "Ask if there's a scheme afoot and how to join",
        "c": "Notice they're up a whole hour earlier than usual",
        "d": "Send a photo of my bedhead as proof of life"
      }
    },
    "q04": {
      "text": "It's a free morning. The sun has just reached the floor.",
      "choices": {
        "a": "Put on shoes and pick a direction once I'm outside",
        "b": "Fold yesterday's laundry with the radio on",
        "c": "Send someone a photo of the flowers in the morning light",
        "d": "Drag a cushion straight into the sunny patch"
      }
    },
    "q05": {
      "text": "You're first to the meeting spot. A friend comes into view!",
      "choices": {
        "a": "Wave high enough for them to spot me at once",
        "b": "Beckon them over to a little lane I just discovered",
        "c": "Guess who it is from their walk, then wave",
        "d": "Peek around a pillar and wait to be spotted"
      }
    },
    "q06": {
      "text": "An old friend texts, “I'm in your neighborhood.”",
      "choices": {
        "a": "Bolt out with one arm still halfway into my jacket",
        "b": "Put the kettle on so we can settle in for a chat",
        "c": "Grab the book I promised to lend them and head out",
        "d": "Tell them the bench outside is in the sun"
      }
    },
    "q07": {
      "text": "Someone new joins your lunch table. What's your opening line?",
      "choices": {
        "a": "“Want to try the canteen's secret menu with me?”",
        "b": "“Is that key ring from the little shop by the station?”",
        "c": "“Let me show you how not to unwrap a rice ball.”",
        "d": "“There's a seat here. What do you like to be called?”"
      }
    },
    "q08": {
      "text": "A friend forgot their umbrella. The rain should let up soon.",
      "choices": {
        "a": "Find a towel so they can dry their shoulders",
        "b": "Lend them my spare umbrella. I'll get it back over lunch",
        "c": "Suggest waiting it out on the seats under the awning",
        "d": "Plot a puddle-free route and make a run for it together"
      }
    },
    "q09": {
      "text": "It's your first visit to a little market street. First stop?",
      "choices": {
        "a": "The alley with a little arrow that just says “this way”",
        "b": "Walk slowly and read the old signs above the shops",
        "c": "The photo board. My head is already through the hole",
        "d": "The greengrocer who waved from the door"
      }
    },
    "q10": {
      "text": "You win a little blank notebook. What goes on page one?",
      "choices": {
        "a": "Fill one corner with a familiar doodle in my favorite pen",
        "b": "Sketch a friend, tear out the page and give it to them",
        "c": "Nothing yet. I like running my hand over the paper",
        "d": "Give myself ten seconds to draw a self-portrait"
      }
    },
    "q11": {
      "text": "A delivery arrives with a ridiculous amount of packing paper.",
      "choices": {
        "a": "Unfold the paper to see how it held everything in place",
        "b": "Put it on my head and debut my new hat",
        "c": "Call over the person who's been waiting for the parcel",
        "d": "See if I can build a tiny fort out of the box and paper"
      }
    },
    "q12": {
      "text": "Your café drink arrives. You've never tried it before.",
      "choices": {
        "a": "Ask for a tasting spoon so my friend can try some too",
        "b": "Enjoy the scent and warm my hands around the cup",
        "c": "Go straight in and come up with a foam mustache",
        "d": "Give it a slow stir until the temperature feels right"
      }
    },
    "q13": {
      "text": "At a group work session, everyone hits a wall. What now?",
      "choices": {
        "a": "Retrace our steps to see where things stopped working",
        "b": "Make myself a paper badge that says “Minister of Breaks”",
        "c": "Go around the table taking drink orders",
        "d": "Build a different prototype out of the scraps"
      }
    },
    "q14": {
      "text": "You've just come out of a movie. First impulse?",
      "choices": {
        "a": "Send a spoiler-free recommendation to a friend",
        "b": "Take the scenic route and let the ending sink in",
        "c": "Try the hero's running style on a wide stretch of pavement",
        "d": "Settle into our usual café to talk it over"
      }
    },
    "q15": {
      "text": "When it's time for a group photo, what do you catch yourself doing?",
      "choices": {
        "a": "Putting on my most solemn passport face",
        "b": "Waving the person on the edge into the group",
        "c": "Trying to get us all into the reflection in a puddle",
        "d": "Spotting the sign that looks like it's growing out of someone's head"
      }
    },
    "q16": {
      "text": "You open a long-forgotten box while clearing out a room.",
      "choices": {
        "a": "Sit on the floor and take my time with each photo",
        "b": "Find an old song and try the dance on the spot",
        "c": "Slip the easily lost bits into little envelopes",
        "d": "Send an old snapshot to the friend who's in it with me"
      }
    },
    "q17": {
      "text": "It's raining on your picnic. Everyone's at the meeting spot.",
      "choices": {
        "a": "Use my umbrella as a microphone for a weather report",
        "b": "Wait by the entrance for anyone still on the way",
        "c": "Go looking for a covered spot where we could picnic",
        "d": "Look at the gaps in the clouds and which way they're moving"
      }
    },
    "q18": {
      "text": "You miss your usual train. Ten minutes until the next one.",
      "choices": {
        "a": "Stretch my legs on the bench at the end of the platform",
        "b": "Do one lap of the station shops against the clock",
        "c": "Check the next connection and put on a familiar song",
        "d": "Pick up a station-only snack to share back home"
      }
    },
    "q19": {
      "text": "A mix-up with the rules means everyone misses a turn.",
      "choices": {
        "a": "Tell the newcomer I got it wrong too",
        "b": "Dream up a spin-off using the accidental rule",
        "c": "Find the exact line that tripped everyone up",
        "d": "Demonstrate the proper way to miss a turn by pretending to snore"
      }
    },
    "q20": {
      "text": "Your favorite lunch spot is unexpectedly closed. Now what?",
      "choices": {
        "a": "Follow the first green light and see where it takes me",
        "b": "Head to my reliable second favorite and settle in",
        "c": "Suggest the place my friend mentioned wanting to try",
        "d": "Grab a rice ball and sit somewhere breezy"
      }
    },
    "q21": {
      "text": "A friend looks down. There's a free seat beside them.",
      "choices": {
        "a": "Ask to sit with them and let them start the conversation",
        "b": "Invite them to explore one unfamiliar street with me",
        "c": "Notice their earbuds and give a small nod when our eyes meet",
        "d": "Sit down and angle my funniest face into their line of sight"
      }
    },
    "q22": {
      "text": "Someone at home lets out a very long sigh.",
      "choices": {
        "a": "Give them a one-song performance of their favorite dance",
        "b": "Set a soft blanket within reach",
        "c": "Fetch the pudding I've been saving for a special occasion",
        "d": "Crack the window and take a deep breath beside them"
      }
    },
    "q23": {
      "text": "You're introducing two people who have never met. How?",
      "choices": {
        "a": "Unpack a strange board game the three of us can try",
        "b": "Remember they've both read the same novel and bring it up",
        "c": "Open with one of my misadventures and introduce them mid-laugh",
        "d": "Greet each by name and pull up chairs"
      }
    },
    "q24": {
      "text": "You're planning a little end-of-project celebration. What do you bring?",
      "choices": {
        "a": "Hot drinks for everyone and one spare mug",
        "b": "One personally chosen treat for each person",
        "c": "A picnic rug big enough for anyone to flop on",
        "d": "A one-minute game we can launch at a moment's notice"
      }
    },
    "q25": {
      "text": "You've got thirty free minutes on a trip. What gets circled on the map?",
      "choices": {
        "a": "That tangle of lanes where I can't see what's at the end",
        "b": "The little lookout with a view of the whole town",
        "c": "The giant sculpture that practically demands a silly pose",
        "d": "The shop whose owner told us to come back"
      }
    },
    "q26": {
      "text": "Bags down. Where do you go first at your holiday rental?",
      "choices": {
        "a": "The little kitchen to get the tea things set up",
        "b": "The balcony so I can show someone the view",
        "c": "The comfiest-looking window seat",
        "d": "Outside. I want to reach the hilltop before dusk"
      }
    },
    "q27": {
      "text": "You can help at one festival stall. Which job do you claim?",
      "choices": {
        "a": "Watching the crowds and moving the sign to a better spot",
        "b": "Calling people over. I've got a line I'd like to try out",
        "c": "Giving directions to visitors who look a bit lost",
        "d": "Inventing a mystery flavor for the menu"
      }
    },
    "q28": {
      "text": "A riverside walk opens out into a little clearing. What now?",
      "choices": {
        "a": "Choose a fallen leaf and give someone a new bookmark",
        "b": "Sit on the grass and listen to the water",
        "c": "Turn a painted line into a long-jump contest",
        "d": "Spread out the rug and smooth the corners for everyone"
      }
    },
    "q29": {
      "text": "Which photo makes your end-of-day group chat?",
      "choices": {
        "a": "The evening view that looked so different from the same window this morning",
        "b": "A ridiculous shadow that landed right across my face",
        "c": "The instant everyone finally arrived",
        "d": "An unidentified gadget I found in a shop I stumbled into"
      }
    },
    "q30": {
      "text": "Five more minutes before bed. How do you spend them?",
      "choices": {
        "a": "Send a little good-luck message to a friend with a big day tomorrow",
        "b": "Find the perfect spot on the pillow and let my eyes close",
        "c": "Put on one song for a spontaneous stretch session",
        "d": "Straighten the blanket and switch the lights off in my usual order"
      }
    },
    "q31": {
      "text": "You get to add one thing to a shared room. What is it?",
      "choices": {
        "a": "An applause button. I'll be pressing it for myself too",
        "b": "A chair by the door for whoever comes in next",
        "c": "An “open me” box with a different surprise every week",
        "d": "A little pair of binoculars for the window"
      }
    },
    "q32": {
      "text": "It's been a lovely day. What do you leave for tomorrow?",
      "choices": {
        "a": "An hour of lovely empty space in my afternoon calendar",
        "b": "A big note by the door with the game I just dreamed up",
        "c": "My usual mug on the counter, ready for breakfast",
        "d": "A favorite snack tucked away as a gift to tomorrow's me"
      }
    }
  }
};

export const houseCatQuizEn = createHouseCatQuiz("en", HOUSE_CAT_TEXT_EN);
