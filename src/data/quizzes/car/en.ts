import { createCarQuiz, type CarText } from "./definition";

const CAR_TEXT_EN: CarText = {
  "title": "If You Were a Car, What Would You Be?",
  "questions": {
    "q01": {
      "text": "The opening bell rings just as you reach a street market. First move?",
      "choices": {
        "a": "Be first in line for the bread I came for",
        "b": "Follow an unfamiliar spice smell down the back lane",
        "c": "Ask what everyone fancies and split a few things",
        "d": "Grab one basket so we can carry everything together"
      }
    },
    "q02": {
      "text": "It's movie night at a friend's. What do you catch yourself doing?",
      "choices": {
        "a": "Checking runtimes to pick a film that ends before the last train",
        "b": "Doing a very serious voice-over for the trailers",
        "c": "Building a nest out of the softest cushions",
        "d": "Changing the batteries in the remote"
      }
    },
    "q03": {
      "text": "A plan falls through. You've got an hour near an unfamiliar station. Now what?",
      "choices": {
        "a": "Order a whole pot of tea at the café with the big windows",
        "b": "Grab the last seat at a workshop that's starting now",
        "c": "Tap along to the music in the square for a while",
        "d": "Find out what the map means by “Old Road”"
      }
    },
    "q04": {
      "text": "It's the night before a picnic. What message do you send?",
      "choices": {
        "a": "“One blanket should do it. I'll bring mine.”",
        "b": "“I'll fix the loose handle on the cooler tonight.”",
        "c": "“East entrance, remember. There's a similar clock on the west side.”",
        "d": "“We've got one more coming! I'll pack extra rice balls.”"
      }
    },
    "q05": {
      "text": "How do you tackle a neighborhood stamp rally?",
      "choices": {
        "a": "Track down the hardest shop to find first",
        "b": "Hand everyone a card and start together",
        "c": "Fill one row using shops already on my way home",
        "d": "Check closing days before choosing the order"
      }
    },
    "q06": {
      "text": "One last thing will fit in your bag for tomorrow's outing. What goes in?",
      "choices": {
        "a": "The sunglasses that look suspiciously good in group photos",
        "b": "A little flask that makes me look forward to the break",
        "c": "A roll of cloth tape for anything that comes loose",
        "d": "A skipping rope for a quick challenge before we set off"
      }
    },
    "q07": {
      "text": "You've arrived at a new park. Where are you?",
      "choices": {
        "a": "By the bike racks, putting a friend's chain back on",
        "b": "Walking through a tunnel of trees to see what's beyond",
        "c": "Finding the sunniest, least windy spot for the blanket",
        "d": "Making sure the early birds and late arrivals find each other"
      }
    },
    "q08": {
      "text": "The group is choosing an act for a festival. Which line is yours?",
      "choices": {
        "a": "“Let's check when the hall is free.”",
        "b": "“Give me thirty seconds. I'll show you.”",
        "c": "“Can we start with the entrance music? I've got just the song.”",
        "d": "“What if we stick to ideas that fit on two tables?”"
      }
    },
    "q09": {
      "text": "Picking a lunch stop on a trip. Which place gets your vote?",
      "choices": {
        "a": "The one with a round table big enough for us all",
        "b": "The counter where two rice balls and soup make an easy order",
        "c": "The place that has our reserved table ready on time",
        "d": "The terrace with an accordion playing outside"
      }
    },
    "q10": {
      "text": "Rain is due this afternoon. How do you spend your day off?",
      "choices": {
        "a": "Put soup on and make a window seat for listening to rain",
        "b": "Clear that gutter I've been meaning to fix",
        "c": "Start the one thing I've been itching to try while it's clear",
        "d": "See how far the covered walkways take me"
      }
    },
    "q11": {
      "text": "Sign-ups are open for a game tournament. The list is empty. What do you do?",
      "choices": {
        "a": "Put my name on the first line. I'll learn in round one",
        "b": "Round up a team of fellow beginners",
        "c": "Reconnect the controller that isn't responding",
        "d": "Fit the whole bracket onto a single sheet"
      }
    },
    "q12": {
      "text": "Which shot goes on the cover of your travel album?",
      "choices": {
        "a": "The gust that blew everyone's hair in the same direction",
        "b": "The road sign with the name of the place I want to visit next",
        "c": "The steaming mugs lined up on the porch",
        "d": "The station clock and our tickets, right when it all began"
      }
    },
    "q13": {
      "text": "Moving day. You have time to unpack one box. Which one?",
      "choices": {
        "a": "The “just tonight” box with my charger and toothbrush",
        "b": "The box with the keys, paperwork and building contacts",
        "c": "The speaker. A new room deserves a first song",
        "d": "My own pillow and mug. That's how a room becomes mine"
      }
    },
    "q14": {
      "text": "Everyone is making dinner together. Where do you start?",
      "choices": {
        "a": "Sharpen the knife that's been squashing the tomatoes",
        "b": "Heat the griddle and make a test pancake",
        "c": "Taste the mystery seasoning at the back of the shelf",
        "d": "Invite the person without a job to be our official taster"
      }
    },
    "q15": {
      "text": "A “today only” sign appears on your way home. Your reaction?",
      "choices": {
        "a": "Follow the arrow around the corner and find out",
        "b": "Stop if I can pick up my groceries there too",
        "c": "Spot the last workshop place and sign up on the spot",
        "d": "Check the closing time and decide whether to go before shopping or after"
      }
    },
    "q16": {
      "text": "You've got a little picnic food left. What next?",
      "choices": {
        "a": "Brew another cup and let the snack break run long",
        "b": "Set a plate aside for the friend arriving late",
        "c": "Fold the empty box into a little takeaway carton",
        "d": "Give the last piece a tiny flag and a moment of fame"
      }
    },
    "q17": {
      "text": "Your meeting spot is under construction. What do you do before everyone arrives?",
      "choices": {
        "a": "Move the map pin to the new entrance and add the time",
        "b": "Strike a thoroughly unmissable pose as the landmark",
        "c": "Find a sheltered bench for whoever gets there early",
        "d": "Help the attendant stand the fallen arrow sign back up"
      }
    },
    "q18": {
      "text": "You've got one turn at the neighborhood raffle. What do you do?",
      "choices": {
        "a": "Give it a spin and peek at the result first",
        "b": "Ask what on earth the “mystery prize” might be",
        "c": "Hand my friend the ticket so we can turn the handle together",
        "d": "Choose a prize that fits in my pocket"
      }
    },
    "q19": {
      "text": "Which message sounds like you in the trip group chat?",
      "choices": {
        "a": "“Anyone we haven't heard from have food allergies?”",
        "b": "“It's booked under this name. I've saved the confirmation.”",
        "c": "“There's a path on the other bank. Fancy taking it back?”",
        "d": "“Play this song the second the sea comes into view!”"
      }
    },
    "q20": {
      "text": "A gust is about to lift the paper plates at a picnic. Quick!",
      "choices": {
        "a": "Tie the plate holder to the basket with spare string",
        "b": "Stack the plates and hold them down with the basket lid",
        "c": "Catch the first one in midair",
        "d": "Move the whole tea setup to a sheltered spot"
      }
    },
    "q21": {
      "text": "The birthday cake comes out. What are you doing?",
      "choices": {
        "a": "Giving everyone a starting note without being asked",
        "b": "Making tea so we can linger over the cake",
        "c": "Sliding folded paper under the wobbly cake stand",
        "d": "Jumping up first to volunteer for candle duty"
      }
    },
    "q22": {
      "text": "A whole day in a new town. Where does your first map pin go?",
      "choices": {
        "a": "The footbridge just off the edge of the tourist map",
        "b": "The big clock where everyone can regroup",
        "c": "The midpoint between the station, market and hotel",
        "d": "Our bus stop for the way home. Two stops have almost identical names"
      }
    },
    "q23": {
      "text": "Which secondhand book would you give a friend?",
      "choices": {
        "a": "A pocket-sized collection of very short stories",
        "b": "The one whose cover matches their outfit almost exactly",
        "c": "A cookbook with a dish for everyone in the group to make",
        "d": "A long novel to take under a blanket on a rainy day"
      }
    },
    "q24": {
      "text": "A hundred-piece puzzle is spread out on the table. Where do you start?",
      "choices": {
        "a": "Try the first two pieces that catch my eye",
        "b": "Separate corners and edges, then build the frame",
        "c": "Look for the strange little creature in the corner of the picture",
        "d": "Divide up the box lid so the pieces can't slide off"
      }
    },
    "q25": {
      "text": "You get a little room all to yourself on Sundays. What goes in?",
      "choices": {
        "a": "A sofa for one and a kettle that's always ready",
        "b": "A vise and a toolbox. Wobbly chairs welcome",
        "c": "An experiment table for trying a new hobby right now",
        "d": "Old maps on the wall for planning the next walk"
      }
    },
    "q26": {
      "text": "What would you love a stall to offer at the local fair?",
      "choices": {
        "a": "A savory pancake cut into four portions for sharing",
        "b": "A whole tasting menu I can hold in one hand",
        "c": "A ticket with the exact time my order will be ready",
        "d": "A stallholder who sings one line with every order"
      }
    },
    "q27": {
      "text": "How do you know you're packed for three days away?",
      "choices": {
        "a": "I've checked the bookings against the departure times",
        "b": "My favorite lounge clothes are right on top",
        "c": "There's still a little room in my one bag for souvenirs",
        "d": "I've stitched the loose handle and given it a good tug"
      }
    },
    "q28": {
      "text": "Ten minutes until sunset. Where do you watch it?",
      "choices": {
        "a": "The little hill across the way that I've never climbed",
        "b": "The puddle that gives me two sunsets for the price of one",
        "c": "The square where the friend coming from the station can find us",
        "d": "The good spot that just opened up. I'm already waving everyone over"
      }
    },
    "q29": {
      "text": "Someone thanks you on the way home. What for?",
      "choices": {
        "a": "Carrying the broken umbrellas back for everyone",
        "b": "Calling the shop just before closing to claim a lost item",
        "c": "Finding a riverside way around the closed street",
        "d": "Staying to wave everyone off, train by train"
      }
    },
    "q30": {
      "text": "Back home, how do you keep a memento of the day?",
      "choices": {
        "a": "Tuck one ticket stub into my notebook. Done",
        "b": "Make an album in order, with the times and places",
        "c": "Save ten seconds of video, wind noise and all",
        "d": "Keep the tea I brought home and brew it slowly tomorrow"
      }
    },
    "q31": {
      "text": "There's a little space left on the group's farewell card. What do you add?",
      "choices": {
        "a": "A tiny drawing of their signature pose",
        "b": "Reinforce the bent corner so the card arrives in one piece",
        "c": "The date and place so we'll remember years from now",
        "d": "“Let's do it again!” I'll get the next plan started"
      }
    },
    "q32": {
      "text": "You've been given one extra day off. What's the best part?",
      "choices": {
        "a": "The friend who couldn't make it can finally come along",
        "b": "I can spend two hours over breakfast and still have a morning left",
        "c": "I can combine my errands and clear both my bag and my calendar",
        "d": "I can buy a ticket one stop farther and get off somewhere new"
      }
    }
  }
};

export const carQuizEn = createCarQuiz("en", CAR_TEXT_EN);
