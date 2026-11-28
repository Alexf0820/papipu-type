import { createStationeryQuiz, type StationeryText } from "./definition";

const STATIONERY_TEXT_EN: StationeryText = {
  "title": "Stationery Type",
  "questions": {
    "q01": {
      "text": "The plan says “under the big clock.” There are three. What now?",
      "choices": {
        "a": "Pick the one nearest the gates and meet anyone who gets lost",
        "b": "Pick the weirdest clock and send a photo from underneath it",
        "c": "Find last time’s photo and compare the backgrounds",
        "d": "Text “The one opposite the bakery?” That detail stuck"
      }
    },
    "q02": {
      "text": "It’s a potluck. Somehow everyone brought bread.",
      "choices": {
        "a": "Pair up the sweet and savory loaves and start a tasting",
        "b": "Stack four slices and invent a sandwich special",
        "c": "Open my bag next to the embarrassed guest. “Bread here, too”",
        "d": "Break off a piece of the best-smelling loaf and pass it along"
      }
    },
    "q03": {
      "text": "Your group is exactly one seat short on the bench.",
      "choices": {
        "a": "Unroll the blanket on the grass. It’s a picnic now",
        "b": "Retrace the route to that roomy bench from last time",
        "c": "Ask to borrow the folding chair I spotted a minute ago",
        "d": "Count seats and find a spot where nobody has to squeeze"
      }
    },
    "q04": {
      "text": "One tangerine sits on a table full of people who just met.",
      "choices": {
        "a": "See if I can peel it in one continuous spiral",
        "b": "Split the first segment with whoever hesitates to take it",
        "c": "Mention the burst of citrus. Everyone’s noticed it now",
        "d": "Pass the segments around as people introduce themselves"
      }
    },
    "q05": {
      "text": "Your measuring spoon has vanished halfway through a new recipe.",
      "choices": {
        "a": "Cook a spoonful of batter and let the taste decide",
        "b": "Check my cooking notes for the amount I used last time",
        "c": "Think back to who washed up and where things went",
        "d": "Find something the same size so the recipe stays on track"
      }
    },
    "q06": {
      "text": "Four odd ends of vegetables are rolling around the fridge.",
      "choices": {
        "a": "Fry one bite of the most unlikely combination",
        "b": "Set some aside before mixing in anyone’s least favorite",
        "c": "Build dinner around whichever one smells the best",
        "d": "Hand everyone a vegetable and get one pot of soup going"
      }
    },
    "q07": {
      "text": "Three cookies came out looking decidedly odd.",
      "choices": {
        "a": "Save a photo and the baking time for the next batch",
        "b": "One looks exactly like a friend’s dog. Save it for them",
        "c": "Work out how to pack them so even the wonky ones travel well",
        "d": "Arrange the three into a brand-new species"
      }
    },
    "q08": {
      "text": "There’s a very blank patch of rice in your lunchbox.",
      "choices": {
        "a": "Keep the plain bit for a breather after the salty stuff",
        "b": "Put one bright plum dead center. Lunch has a focal point",
        "c": "Trade a bite of my side dish for one of my neighbor’s",
        "d": "Make a tiny constellation out of sesame seeds"
      }
    },
    "q09": {
      "text": "One person blinked in the group photo.",
      "choices": {
        "a": "Look through the whole burst for the right frame",
        "b": "Show them first and find out which shot they like",
        "c": "Retake it from the same spot and keep both for everyone",
        "d": "Call “Everybody blink!” and take one more"
      }
    },
    "q10": {
      "text": "A very sleepy good-night sticker lands in the wrong group chat.",
      "choices": {
        "a": "Share my own wrong-chat story and ease back into the conversation",
        "b": "Point out the sticker’s little sleepy face. “This one’s a keeper”",
        "c": "Rally the group for a chorus of good nights",
        "d": "Declare the first meeting of the imaginary nap club"
      }
    },
    "q11": {
      "text": "A mysterious ticket falls out of a borrowed book.",
      "choices": {
        "a": "Notice the bent corner and tuck the ticket in an envelope with a note",
        "b": "Put it back on the exact page and plan a safe return",
        "c": "Call the owner before I close the book. Let’s solve this today",
        "d": "Read the date and the page together and imagine the trip"
      }
    },
    "q12": {
      "text": "The jigsaw is finished, apart from one very conspicuous hole.",
      "choices": {
        "a": "Give the little patch of tabletop showing through a title",
        "b": "Split the room into search areas and get the team moving",
        "c": "Draw an alternate ending on a scrap that fits",
        "d": "Have tea with the person who built it, then look together"
      }
    },
    "q13": {
      "text": "Something smells wonderful down a lane that’s missing from the map.",
      "choices": {
        "a": "Snap the storefront for the friend who’d love it",
        "b": "Set a turnaround time so nobody’s left waiting",
        "c": "Head for the corner to see what’s baking",
        "d": "Note the main street so I can retrace the detour later"
      }
    },
    "q14": {
      "text": "You have twenty minutes to yourself on a trip.",
      "choices": {
        "a": "Pick the one sight I’ll want to tell people about back home",
        "b": "Round up anyone headed the same way and go together",
        "c": "Find an unfamiliar vending machine and try its oddest button",
        "d": "Join a tired traveler at a café with a free table"
      }
    },
    "q15": {
      "text": "Halfway through your walk, the path is closed today.",
      "choices": {
        "a": "Check distances and choose a detour that’s easy on everyone",
        "b": "Flip a coin for the next turn. Today’s an expedition",
        "c": "Piece together the back route I took once before",
        "d": "Send a photo of the sign to the friend following behind"
      }
    },
    "q16": {
      "text": "Five minutes left to buy a souvenir.",
      "choices": {
        "a": "Grab a box we can split and head for the till",
        "b": "Pick the thing whose flavor I absolutely cannot guess",
        "c": "Get a mix so nobody gets stuck with a flavor they dislike",
        "d": "Choose the color that takes me right back to the best moment"
      }
    },
    "q17": {
      "text": "The credits roll. A friend asks what you thought.",
      "choices": {
        "a": "Name one scene that worked for me and one that didn’t",
        "b": "Act out my alternate ending on the spot",
        "c": "Trace the ending back to that throwaway line in the opening",
        "d": "Start with the tiny moment that made my friend laugh"
      }
    },
    "q18": {
      "text": "Your friends are making a shared playlist.",
      "choices": {
        "a": "Collect a song from each person and build the running order",
        "b": "Put two unlikely tracks together and try the transition",
        "c": "Leave a slot for the friend who hasn’t picked anything yet",
        "d": "Choose the track whose chorus changes the room in one second"
      }
    },
    "q19": {
      "text": "There’s a hat nobody recognizes in an old photo.",
      "choices": {
        "a": "Recreate it with a towel and see who can pull it off",
        "b": "Open the rest of that day’s pictures and follow the hat",
        "c": "Send it to the one person who remembers things like this",
        "d": "Line up the dates and places to narrow down its owner"
      }
    },
    "q20": {
      "text": "You turn the page while reading aloud. Just a picture.",
      "choices": {
        "a": "Promote the frog in the corner to leading role",
        "b": "Give the youngest listener time to point something out",
        "c": "Tell the story of the bright red shoe that caught my eye",
        "d": "Invite one line from each listener and build the next scene"
      }
    },
    "q21": {
      "text": "Your friend’s birthday card has a completely blank cover.",
      "choices": {
        "a": "Start with a handprint and turn it into a picture",
        "b": "Draw a four-panel memory only the two of us will recognize",
        "c": "Add the little line that made them laugh yesterday",
        "d": "Divide up the space so every message gets a home"
      }
    },
    "q22": {
      "text": "Rearranging the room leaves one whole shelf empty.",
      "choices": {
        "a": "Open a one-day museum of peculiar little objects",
        "b": "Leave it clear so someone can put their things down",
        "c": "Give one favorite bowl a shelf all to itself",
        "d": "Give the things everyone asks for a shelf together"
      }
    },
    "q23": {
      "text": "First plane of the paper-plane contest. How do you fold it?",
      "choices": {
        "a": "Let my fingers retrace the design that flew best years ago",
        "b": "Remember where the last one landed and pass on a small tip",
        "c": "Line up both sides and make a model anyone can copy",
        "d": "Bend one wing and launch it to find out what happens"
      }
    },
    "q24": {
      "text": "There’s room for one more color on the event sign.",
      "choices": {
        "a": "Step back with someone and fix the hard-to-read bit",
        "b": "Make just the date pop so you can catch it walking past",
        "c": "Get the stall leads together and agree on a wayfinding color",
        "d": "Test an unexpected color pairing on a scrap first"
      }
    },
    "q25": {
      "text": "A whole hour opens up on your day off.",
      "choices": {
        "a": "Open my half-finished book where the page is creased",
        "b": "Send a song to the friend it suddenly reminded me of",
        "c": "Take a walk that gets me back with time to breathe",
        "d": "Ride to a stop I’ve never tried and walk back"
      }
    },
    "q26": {
      "text": "It’s raining. Getting off the couch seems ambitious.",
      "choices": {
        "a": "Share half my blanket and settle back in",
        "b": "Listen for that one perfect run of drops on the window",
        "c": "Find another couch dweller and sync up a film over a call",
        "d": "Make up song titles for whatever rhythm the rain is playing"
      }
    },
    "q27": {
      "text": "Just before sleep, tomorrow’s errand pops into your head.",
      "choices": {
        "a": "Leave the tiniest reminder where morning-me will spot it",
        "b": "Work backward from the errand and set a sensible alarm",
        "c": "Put the bag by the door now. Done",
        "d": "Open my planner and put it between the other things tomorrow"
      }
    },
    "q28": {
      "text": "You’ve made tea for one and everyone comes home early.",
      "choices": {
        "a": "Pass the pot around while the aroma is at its best",
        "b": "Round up the cups and call an impromptu tea break",
        "c": "Try a splash of cold milk and see how far the pot stretches",
        "d": "Give the first cup to whoever looks like they need a minute"
      }
    },
    "q29": {
      "text": "Time to return a borrowed umbrella.",
      "choices": {
        "a": "Attach a small note about just how much it helped that day",
        "b": "Dry it and arrange a time that’s easy for its owner",
        "c": "Walk it over while the sky is clear",
        "d": "Retell the funny part of the day I borrowed it"
      }
    },
    "q30": {
      "text": "How do you share the photos from a group trip?",
      "choices": {
        "a": "Put the one shot that feels like the trip on the cover",
        "b": "Gather everyone’s shots into one album and send it around",
        "c": "Turn three pictures into a trailer for a movie that doesn’t exist",
        "d": "Let camera-shy friends pick their favorites first"
      }
    },
    "q31": {
      "text": "There’s one blank price tag left at the craft fair.",
      "choices": {
        "a": "Mark the matching items at the far end so nobody has to ask",
        "b": "Flip it, draw an arrow, and make a sign on the spot",
        "c": "Note today’s bestseller on the back and file it for next time",
        "d": "Make a hold tag for the shopper who wanted a little time"
      }
    },
    "q32": {
      "text": "A friend asks for one good thing from your day.",
      "choices": {
        "a": "Two friends from different circles really hit it off",
        "b": "The unlikely topping that turned out to belong on toast",
        "c": "Tea felt easy again with someone I’d had an awkward moment with",
        "d": "The outrageous color of the sky for three seconds on the way home"
      }
    }
  }
};

export const stationeryQuizEn = createStationeryQuiz("en", STATIONERY_TEXT_EN);
