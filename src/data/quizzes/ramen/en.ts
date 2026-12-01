import { createRamenQuiz, type RamenText } from "./definition";

const RAMEN_TEXT_EN: RamenText = {
  "title": "If You Were Ramen, Which Bowl Would You Be?",
  "questions": {
    "q01": {
      "text": "You've got fifteen minutes to spare by the station. Where to?",
      "choices": {
        "a": "My usual bakery for my usual bread and one unfamiliar jam",
        "b": "Follow the side street to a shop that opened this morning",
        "c": "Find a bench, put my bags down and clear my head",
        "d": "Replay the bit just before the chorus of the song I'm learning"
      }
    },
    "q02": {
      "text": "You get to make a name tag for a group event. What's yours like?",
      "choices": {
        "a": "Flip it over and I've got a second identity",
        "b": "Small name, tiny drawing a kindred spirit might spot",
        "c": "Big readable letters, with a little pronunciation guide",
        "d": "Put the spare stickers in the middle so everyone can decorate"
      }
    },
    "q03": {
      "text": "A friend is moving. You get to open the first box. Which one?",
      "choices": {
        "a": "Cups. Someone looks like they could use some water",
        "b": "Hallway stuff. The key dish belongs right by the door",
        "c": "Ask my friend quietly which box they'd like us to open together",
        "d": "The one marked “Mystery.” What on earth is that big thing?"
      }
    },
    "q04": {
      "text": "You've opened a fresh planner. What goes in first?",
      "choices": {
        "a": "A tune I'd love to learn this year, with boxes for practice days",
        "b": "Birthdays, with circles around weekends we might meet up",
        "c": "A comic on the spare pages, each panel playing off the last",
        "d": "Just my next appointment. I like being able to find it"
      }
    },
    "q05": {
      "text": "How do you start a lap of a street fair?",
      "choices": {
        "a": "Try the mystery draw before I know what the prizes are",
        "b": "Walk one lap, then go straight to the one stall I want",
        "c": "Watch the candy maker turn a blob into a bird, right to the last feather",
        "d": "Octopus balls from one stall, cheese from another. A menu in the making"
      }
    },
    "q06": {
      "text": "Someone you recently met gets on your train. What do you do?",
      "choices": {
        "a": "Wave when our eyes meet, and scoot over if they come my way",
        "b": "Notice the heavy bag and make a bit more room on the seat",
        "c": "Call them over and ask how yesterday's story ended",
        "d": "Say my usual hello and remember to say goodbye at my stop"
      }
    },
    "q07": {
      "text": "Everyone's drawing a neighborhood map on one big sheet. Your bit?",
      "choices": {
        "a": "Draw the huge clock everybody knows at the meeting point",
        "b": "Volunteer to explore the street nobody has tried yet",
        "c": "Mark the gentler route for anyone who'd rather skip the hill",
        "d": "One clean, bold line through the confusing fork"
      }
    },
    "q08": {
      "text": "Rain just cleared your afternoon. How do you spend it?",
      "choices": {
        "a": "Combine two old card games and test my new rules",
        "b": "My regular café. I want to hear how the owner's doing",
        "c": "Silence my phone and move into a book for a while",
        "d": "Give that stubborn bread recipe another go, from the very first rise"
      }
    },
    "q09": {
      "text": "You've freed up a whole shelf. What goes there?",
      "choices": {
        "a": "One useful thing, exactly where my hand can reach it",
        "b": "Things I've made, with room for the next one",
        "c": "A mini display stand I'm building out of a jar and a board",
        "d": "Gifts from my favorite people, arranged in an order only I know"
      }
    },
    "q10": {
      "text": "The group photo is about to happen. What do you say?",
      "choices": {
        "a": "“Can we see everyone in the back?”",
        "b": "“One more, with the photographer in it this time!”",
        "c": "“On three. You know the drill.”",
        "d": "“Everybody jump! Let's see who gets the most air.”"
      }
    },
    "q11": {
      "text": "You're picking a souvenir. What catches your hand?",
      "choices": {
        "a": "The sweets that went down well last time, in this year's wrapper",
        "b": "One little plate that fits my hand. I'll use it tonight",
        "c": "A sampler with enough different flavors to pass around",
        "d": "A wooden spoon I can finish myself after a lesson"
      }
    },
    "q12": {
      "text": "A new café hands you a long menu. What now?",
      "choices": {
        "a": "Read it through in peace before deciding",
        "b": "Order the dish with the name I can't stop wondering about",
        "c": "Ask the person who's stuck if they'd like to split two dishes",
        "d": "Build a set meal out of two side dishes"
      }
    },
    "q13": {
      "text": "Your paper plane noses straight into the floor. What next?",
      "choices": {
        "a": "Adjust one crease and launch again from the same spot",
        "b": "Curl the wingtips. A weird flight path counts as progress",
        "c": "Wait for the room to empty, then run my own flight trials",
        "d": "Give the next launch to the kid who fetched it for me"
      }
    },
    "q14": {
      "text": "It's a potluck lunch. What do you bring?",
      "choices": {
        "a": "A big easy-to-share dish that tastes good at room temperature",
        "b": "The rolled omelet people ask me to bring every time",
        "c": "A recipe I've never tried. I'll take the first bite myself",
        "d": "One crisp, light side to go with all the richer dishes"
      }
    },
    "q15": {
      "text": "There's a sign halfway up the hill on your walk. Your move?",
      "choices": {
        "a": "See the word “lookout” and head straight up",
        "b": "Last time I stopped here. Today I'm aiming for the bend",
        "c": "Keep to my usual loop and note where to turn on the way back",
        "d": "Add my hand to the sign's shadow and turn it into an animal"
      }
    },
    "q16": {
      "text": "You're lending someone a book. What goes on the bookmark?",
      "choices": {
        "a": "“Whenever you're done.” They've got a lot on this week",
        "b": "Just one page number I love",
        "c": "A space for each reader to add their favorite scene",
        "d": "A secret question for just us to discuss after the last page"
      }
    },
    "q17": {
      "text": "Four rolls of colored tape on your desk. Any ideas?",
      "choices": {
        "a": "Turn an empty box into a bus. Blue tape for the windows!",
        "b": "Invent a seal that only goes on my personal letters",
        "c": "Color-code the identical chargers so nobody grabs the wrong one",
        "d": "Mark a course on the floor and gather everyone at the starting line"
      }
    },
    "q18": {
      "text": "It's your first free morning in ages. What's the plan for your first cup?",
      "choices": {
        "a": "My usual mug, with a change of scenery by the window",
        "b": "Open that intriguing tea I've been saving",
        "c": "Take one unhurried sip before adding anything",
        "d": "Steep it ten seconds less than last time and see what changes"
      }
    },
    "q19": {
      "text": "The lettering for a festival sign won't quite fit. What do you do?",
      "choices": {
        "a": "Cut one word. Now you can read it from across the room",
        "b": "Turn the last word into a drawing perched on the edge",
        "c": "Make the last letter stick right out of the sign",
        "d": "Take the draft somewhere quiet and work on the spacing"
      }
    },
    "q20": {
      "text": "Your favorite cup has a chip. What do you do?",
      "choices": {
        "a": "Tell its story and turn it into a keepsake holder for the family",
        "b": "Read up on repair and practice on a spare piece",
        "c": "Find one from the same range. I love how it sits in my hand",
        "d": "First ask the person washing up if their hands are okay"
      }
    },
    "q21": {
      "text": "The movie's over. How do you share your thoughts?",
      "choices": {
        "a": "Talk about that one scene with the friend walking beside me",
        "b": "Pass a tissue and give the ending a moment to land",
        "c": "Get everyone together to name one moment they loved",
        "d": "Point out the little prop that made it back from the first film"
      }
    },
    "q22": {
      "text": "Your favorite band is back for an encore! What's your move?",
      "choices": {
        "a": "Get to my feet and clap until my hands tingle",
        "b": "Put my phone away and just listen for one whole song",
        "c": "Tap out the rhythm I've been practicing on my knees",
        "d": "Grin when I hear how the encore fits with the last song"
      }
    },
    "q23": {
      "text": "You've planted a container garden together. What happens next?",
      "choices": {
        "a": "Take a picture from the same angle to track what changes",
        "b": "Spend a quiet moment with my own pot every morning",
        "c": "Leave a simple chart showing just the watering days",
        "d": "Check the soil for whoever's away that week"
      }
    },
    "q24": {
      "text": "It's suddenly your turn to introduce yourself. What do you say?",
      "choices": {
        "a": "My name and the one thing I do every single week",
        "b": "The odd nickname I got when somebody misheard my name",
        "c": "“Give me ten seconds and I'll draw you!”",
        "d": "Mention something I share with the last speaker"
      }
    },
    "q25": {
      "text": "You're helping out at a small gig. Where do you stand?",
      "choices": {
        "a": "Just outside the entrance, to help anyone who hesitates",
        "b": "Near the seats so I can help people sit together",
        "c": "At last year's desk, where the regulars will look for me",
        "d": "On the street with our handmade sign"
      }
    },
    "q26": {
      "text": "There's a pile of fabric scraps you can use. What will you make?",
      "choices": {
        "a": "One plain little tag for the key I use most",
        "b": "A little drawstring bag so I can practice even stitches",
        "c": "A one-of-a-kind pocket from two wildly different prints",
        "d": "A book cover with a pattern only a close friend would recognize"
      }
    },
    "q27": {
      "text": "You spot a handful of white pebbles in the park. What crosses your mind?",
      "choices": {
        "a": "Add a leaf and I've got a tiny rice-ball shop",
        "b": "Better move that one off the path before someone trips",
        "c": "I wonder how each one changes color when it's wet",
        "d": "We could each pick one and hunt for its twin"
      }
    },
    "q28": {
      "text": "You're half an hour early to meet a friend. What now?",
      "choices": {
        "a": "Join the drop-in workshop outside the station",
        "b": "Visit the shop I've wanted to try solo and be back on time",
        "c": "Send one clear photo of the exit and meeting spot",
        "d": "Wait at our usual spot and check the timetable for later"
      }
    },
    "q29": {
      "text": "You and a few friends are making a late snack from a nearly empty fridge.",
      "choices": {
        "a": "Set out a bowl for everyone. “How many servings can we make?”",
        "b": "Make my trusty standby with what's in the pantry",
        "c": "Volunteer to open the mystery can",
        "d": "Pick the two ingredients that would taste best together"
      }
    },
    "q30": {
      "text": "A shop hands you a stamp card. What's your style?",
      "choices": {
        "a": "Fill it to the last square and enjoy the little trail of dates",
        "b": "When it's full, draw legs on the back and turn it into a creature",
        "c": "Keep just the one from my favorite shop in a special pocket",
        "d": "Help a friend who's collecting stamps by ordering together"
      }
    },
    "q31": {
      "text": "What kind of birthday celebration would make your day?",
      "choices": {
        "a": "Dinner for two with time for a proper conversation",
        "b": "A tableful of friends lingering over the last bites of hot pot",
        "c": "A treasure hunt that leads me to the present",
        "d": "Our yearly cake. Even the familiar box makes me happy"
      }
    },
    "q32": {
      "text": "The outing is over. What's your last message to the group?",
      "choices": {
        "a": "“Group photo here,” with one easy-to-find link",
        "b": "“How's your foot?” to the friend who looked tired",
        "c": "“I wrote down what worked so we're set for next time.”",
        "d": "“I just found something fun for next month!”"
      }
    }
  }
};

export const ramenQuizEn = createRamenQuiz("en", RAMEN_TEXT_EN);
