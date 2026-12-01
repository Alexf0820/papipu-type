import { createGemQuiz, type GemText } from "./definition";

const GEM_TEXT_EN: GemText = {
  "title": "If You Were a Gem, Which Would You Be?",
  "questions": {
    "q01": {
      "text": "The café is new to you, and you can sit anywhere. Where do you go?",
      "choices": {
        "a": "I'll order anything. The window seat, though, is essential",
        "b": "Right up front for the latte art demo that just started",
        "c": "Check which chair leaves room for people to get past",
        "d": "Give my tired friend the sunny spot"
      }
    },
    "q02": {
      "text": "Someone gives you a blank notebook. What goes on page one?",
      "choices": {
        "a": "A tiny comic that reads from the back with the book upside down",
        "b": "That one sentence in my head, written out until the words feel right",
        "c": "One line from each friend, in their own handwriting",
        "d": "“Notebook of a Genius.” It makes me laugh, at least"
      }
    },
    "q03": {
      "text": "You're making dumplings with friends. What's your move?",
      "choices": {
        "a": "Leave a space beside me for whoever hasn't tried folding one",
        "b": "Three pleats. Round wrappers, square wrappers: three pleats",
        "c": "Work quietly on the tiny finger movements that make a neat fold",
        "d": "Start laying out wrappers. Who wants to make a giant one?"
      }
    },
    "q04": {
      "text": "A chalkboard says “Add anything.” What do you draw?",
      "choices": {
        "a": "A new leaf on the little sprout someone drew yesterday",
        "b": "Turn an eraser smudge into a remarkably dignified eggplant",
        "c": "Draw a frame around the words. It's a gallery now",
        "d": "Date my drawing in a corner where it won't cover anyone else's"
      }
    },
    "q05": {
      "text": "Your local bakery wants a name for its new loaf. How do you help?",
      "choices": {
        "a": "Taste it warm and enter a name on the spot",
        "b": "Ask what's inside so the name helps a first-time customer",
        "c": "Pass an entry slip to the regular who's tried every test batch",
        "d": "Look at it sideways and name the creature I see"
      }
    },
    "q06": {
      "text": "Rain on your first day off in ages. What's the upside?",
      "choices": {
        "a": "I get to disappear into that enormous novel at last",
        "b": "It's an excuse to invite people over for the afternoon",
        "c": "My watering can gets a well-earned “Closed Today” sign",
        "d": "Time for the doughnut I only buy on rainy days"
      }
    },
    "q07": {
      "text": "The first customer arrives at your festival stall. Where are you?",
      "choices": {
        "a": "Adding today's terrible pun to the corner of the menu",
        "b": "Finally delivering the sales pitch I've been rehearsing",
        "c": "Finding a half-and-half order for a family that can't decide",
        "d": "Checking the prices and change before I take the till"
      }
    },
    "q08": {
      "text": "You pick up a particularly large fallen leaf. Why take it home?",
      "choices": {
        "a": "Against the window it looks like a map of a city I've never seen",
        "b": "I press exactly one leaf on this date every year",
        "c": "I want to draw the veins slowly, one pencil line at a time",
        "d": "I know someone stuck indoors who'd love a little piece of autumn"
      }
    },
    "q09": {
      "text": "A friend shows you an old group photo. What catches your eye first?",
      "choices": {
        "a": "The clock hands. The shadows tell me it was morning",
        "b": "The kid on the edge now stands in the middle of every picture",
        "c": "Upside down, the row of heads looks like a mountain range",
        "d": "A tiny ad in the background for the film I'm obsessed with"
      }
    },
    "q10": {
      "text": "After the festival, you can take one thing home. Which is it?",
      "choices": {
        "a": "The back of the rota, covered in everybody's doodles",
        "b": "The gloriously misspelled noodle sign",
        "c": "A scrap of the fabric whose color I insisted on",
        "d": "The game that went down a storm. I want another round at home"
      }
    },
    "q11": {
      "text": "You're making one rice ball. What makes it unmistakably yours?",
      "choices": {
        "a": "I'll experiment with fillings. Seaweed goes on at the last second",
        "b": "Before wrapping it, I check whether the person likes spicy food",
        "c": "The wrapper opens to reveal my helpful note: “Rice inside.”",
        "d": "Show a first-timer the gentle squeeze that keeps it together"
      }
    },
    "q12": {
      "text": "Fifteen minutes until your train. What do you do near the station?",
      "choices": {
        "a": "Find a quiet bench where I can sink back into my chapter",
        "b": "Follow the drums and clap along with the new crowd",
        "c": "Notice my friend's blister and find somewhere to sit together",
        "d": "Use the station's round window as a frame for street photos"
      }
    },
    "q13": {
      "text": "Two seedlings come up in your little pot. What do you do?",
      "choices": {
        "a": "Keep a height chart and look forward to checking each morning",
        "b": "Add a tiny bridge. Now they're trees on opposite riverbanks",
        "c": "Study the tips of the leaves and mix that precise shade of green",
        "d": "Agree on watering days with the person who'll look after them too"
      }
    },
    "q14": {
      "text": "You share a table with someone who speaks a different language. What happens?",
      "choices": {
        "a": "Make my best “delicious!” face and share the laugh",
        "b": "Say the one phrase I practiced, in my own voice",
        "c": "Mime asking for a local favorite, then order it",
        "d": "Match what they're pointing at to the picture on the menu"
      }
    },
    "q15": {
      "text": "Given a pile of empty boxes and a free afternoon, what do you make?",
      "choices": {
        "a": "An entrance to a cardboard maze that deserves a cheer",
        "b": "A little house a kid can keep adding rooms to tomorrow",
        "c": "My dream house. The chimney stays, whatever else changes",
        "d": "A town that changes from day to night when you flip a box"
      }
    },
    "q16": {
      "text": "There's one last bite on the dinner plate. What do you do?",
      "choices": {
        "a": "Offer to split it with the person eyeing it",
        "b": "Quietly check if anyone hasn't tried it yet",
        "c": "Start doing sports commentary on the approaching chopsticks",
        "d": "Ask the cook about the seasoning I've been trying to place"
      }
    },
    "q17": {
      "text": "Time for the annual group photo. What's your idea this year?",
      "choices": {
        "a": "Same lineup, then one more photo of just our shoes",
        "b": "Study the old print and recreate the way the light fell",
        "c": "Bring the newcomer into the middle next to me",
        "d": "Pick a ridiculous cue so the shutter catches the real laughs"
      }
    },
    "q18": {
      "text": "You get one place on the library's staff-picks shelf. Your choice?",
      "choices": {
        "a": "The book that gets me on exactly the same page every time",
        "b": "The new book I'm desperate to talk about right this minute",
        "c": "The perfect answer to someone's request for “short and good”",
        "d": "A first volume that'll give a new reader a whole series to look forward to"
      }
    },
    "q19": {
      "text": "Someone says the square's big clock runs five minutes fast. Your reaction?",
      "choices": {
        "a": "Check my watch and see exactly how far off it is",
        "b": "Start a story about a square that lives five minutes in the future",
        "c": "Greet my friend as a traveler from five minutes in the future",
        "d": "Settle in for a chat with the person who looks after the clock"
      }
    },
    "q20": {
      "text": "The gift wrap comes up a little short. Now what?",
      "choices": {
        "a": "Cover the gap with a “No peeking through this window” sign",
        "b": "Use a ribbon from a gift I received and pass it on",
        "c": "Change the wrap but keep my signature bow",
        "d": "Ask my wrapping partner which second color would go well"
      }
    },
    "q21": {
      "text": "You get a glimpse of a band's rehearsal. What draws you in?",
      "choices": {
        "a": "The time they spend playing one note until it feels right",
        "b": "The instant one small nod brings everybody in together",
        "c": "The shared laugh just after someone fluffs a line",
        "d": "The one song they insist on ending with, whatever the set list"
      }
    },
    "q22": {
      "text": "A whole free day with a map of an unfamiliar town. What kind of trip is it?",
      "choices": {
        "a": "Be first through the door at a one-day-only event",
        "b": "Plot a route that suits my friend's pace and the time we have",
        "c": "Ask each little shop for a recommendation for my next stop",
        "d": "Turn the map until I find a route shaped like a star"
      }
    },
    "q23": {
      "text": "You're making a bookmark to give away. What's it like?",
      "choices": {
        "a": "A tree they can add a little fruit to for each book they've read",
        "b": "The handmade paper I spent days testing for just the right feel",
        "c": "One I measured to make sure it won't dent the pages",
        "d": "A woven strip with our two favorite colors meeting in the middle"
      }
    },
    "q24": {
      "text": "A gust scatters all the papers on the table. What's your first line?",
      "choices": {
        "a": "“That page was always going on top. Let's start there.”",
        "b": "“In this order it sounds like a completely different story.”",
        "c": "“I'll get the ones over there! Can you grab these?”",
        "d": "“The manuscript is out on tour.” Then I shut the window"
      }
    },
    "q25": {
      "text": "You finish a round of a board game. What sticks with you?",
      "choices": {
        "a": "The two quiet players chatting away together by the end",
        "b": "My own remarkably distinguished last-place finish",
        "c": "The satisfaction of finally playing the move I had my heart set on",
        "d": "That burning certainty that the next round is mine"
      }
    },
    "q26": {
      "text": "There's a visitors' book at a tiny exhibition. What do you write?",
      "choices": {
        "a": "One precise detail about the work that stopped me in my tracks",
        "b": "A note to the artist saying I'll be back for their next piece",
        "c": "An alternate title I'd give one of the paintings",
        "d": "Sit for a bit, then find the words for how it left me feeling"
      }
    },
    "q27": {
      "text": "Someone asks you to taste their soup. How do you describe it?",
      "choices": {
        "a": "“If this flavor had a color, it would be sunset orange.”",
        "b": "First ask what the cook tried this time, then taste for it",
        "c": "Remember the previous batch and point out what's come along",
        "d": "“My second-helping stomach is open for business.” Hold out bowl"
      }
    },
    "q28": {
      "text": "The festival drums stop. Ten seconds of silence. What do you do?",
      "choices": {
        "a": "Start the next rhythm with a single clap",
        "b": "Listen all the way to the end of the fading note",
        "c": "Watch the drummer for a clue. Is this a rest or a problem?",
        "d": "Hold the final pose I practiced until the beat comes back"
      }
    },
    "q29": {
      "text": "You keep a little jar of memories. What goes in today?",
      "choices": {
        "a": "The doodle nobody can explain without laughing",
        "b": "The ticket I chose purely because I wanted to go",
        "c": "The entry number from the day I finally went for it",
        "d": "Two separately paid receipts that turned out to have consecutive numbers"
      }
    },
    "q30": {
      "text": "A friend has had a long day. What little treat do you bring?",
      "choices": {
        "a": "Something for today and a pastry for their busy morning tomorrow",
        "b": "An ordinary snack wrapped like a treasure map",
        "c": "Track down the flavor they once mentioned in passing",
        "d": "Something to share, and an invitation to come over if they feel like it"
      }
    },
    "q31": {
      "text": "You can put a small sign on your desk. What does it say?",
      "choices": {
        "a": "“Deep in thought. Back in one more sentence.”",
        "b": "“Snack advice. Walk-ins welcome.”",
        "c": "“Read the other side for a different answer.”",
        "d": "“Please leave this corner clear. The mug has a reservation.”"
      }
    },
    "q32": {
      "text": "You're writing to yourself one year from now. What's the last line?",
      "choices": {
        "a": "“For the days you laughed hardest, check the circles in the diary.”",
        "b": "“If there's someone you'd like to read this with, read it aloud.”",
        "c": "“If even one of today's seeds has sprouted, tell me about it.”",
        "d": "“When you open this, go do one thing you're excited about today!”"
      }
    }
  }
};

export const gemQuizEn = createGemQuiz("en", GEM_TEXT_EN);
