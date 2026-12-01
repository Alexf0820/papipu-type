import { createDogQuiz, type DogText } from "./definition";

const DOG_TEXT_EN: DogText = {
  "title": "If You Were a Dog, Which Breed Would You Be?",
  "questions": {
    "q01": {
      "text": "It's a day off. You step outside and reach the first corner. Which way?",
      "choices": {
        "a": "Straight to my favorite bakery. I've had it in mind all morning",
        "b": "Whichever way my friend is going. I just spotted them",
        "c": "Pause in the shade and see which street is quieter",
        "d": "Something smells amazing. Follow my nose"
      }
    },
    "q02": {
      "text": "Ten minutes until everyone leaves. What are you doing?",
      "choices": {
        "a": "Counting heads and finding the missing umbrella",
        "b": "Tilting my hat in the mirror until somebody spots it",
        "c": "Shoes on, sitting by the door. Ten minutes is a whole break",
        "d": "Working a stuck zipper loose, one tooth at a time"
      }
    },
    "q03": {
      "text": "You've got three minutes until the toast pops.",
      "choices": {
        "a": "Watch the steam curl up from my cup",
        "b": "Stay by the dial. There's one shade of toast I like",
        "c": "Make a face out of the fruit on my plate",
        "d": "Warm a second mug for whoever's up next"
      }
    },
    "q04": {
      "text": "Half a day to yourself on a trip. What do you do first?",
      "choices": {
        "a": "Go looking for a dish I can't even name from a local flyer",
        "b": "Pick up the walking puzzle I didn't finish yesterday",
        "c": "Mark the places I'd like to see and plot a route",
        "d": "Settle into a café window seat and watch the street"
      }
    },
    "q05": {
      "text": "There's one empty chair at a get-together. What do you do?",
      "choices": {
        "a": "Wave over the person who's still standing",
        "b": "Listen for a moment before slipping into the seat",
        "c": "Ask what's in the odd little box on the table",
        "d": "Shift the chairs so everyone can see each other"
      }
    },
    "q06": {
      "text": "Group photo. Three seconds till the shutter!",
      "choices": {
        "a": "Strike my signature pose from the back row",
        "b": "Let the person next to me make me smile",
        "c": "Hold the wobbly tripod leg steady till it clicks",
        "d": "Keep my usual straight face in a sea of silly ones"
      }
    },
    "q07": {
      "text": "A friend asks you out for tea because they need to talk.",
      "choices": {
        "a": "Pick up where we left off last time and give it time",
        "b": "Tell them how glad I am to see them",
        "c": "Order another pot so there's no reason to rush",
        "d": "Listen to their tone and let them find the first words"
      }
    },
    "q08": {
      "text": "It's a picnic with lots of new faces. What's your opening move?",
      "choices": {
        "a": "Pass out plates and cups and make room",
        "b": "Head straight for the one dish I came for",
        "c": "Give a sausage octopus a tiny speaking part",
        "d": "Try to guess what's in the unfamiliar sandwich"
      }
    },
    "q09": {
      "text": "The shop you came for is unexpectedly closed.",
      "choices": {
        "a": "Step back and read the whole note on the door",
        "b": "Investigate that little sign around the corner",
        "c": "Line up three backup spots by walking distance",
        "d": "Take our finest disappointed-face photo by the door"
      }
    },
    "q10": {
      "text": "Your afternoon just opened up.",
      "choices": {
        "a": "Pull a chair into the sun and stretch out",
        "b": "Have another crack at the drawer that keeps sticking",
        "c": "Claim that time for the movie I've been wanting to see",
        "d": "Text the first person who comes to mind"
      }
    },
    "q11": {
      "text": "Two map apps disagree about the way home.",
      "choices": {
        "a": "My usual turning has earned my loyalty",
        "b": "Compare the light and foot traffic on both routes",
        "c": "Finish tracing the route I already started checking",
        "d": "Pick the street whose name makes me curious"
      }
    },
    "q12": {
      "text": "Rain canceled the outdoor plan. What happens indoors?",
      "choices": {
        "a": "A towel cape and a one-minute show",
        "b": "Take drink orders and head for the kitchen",
        "c": "Settle where I can hear the rain best",
        "d": "Sort the games by how many people can play"
      }
    },
    "q13": {
      "text": "You've got a whole park lawn to play on. What's first?",
      "choices": {
        "a": "Track down the rustle under the leaves",
        "b": "Make a small obstacle course with cones",
        "c": "Nail a spin and check who saw it",
        "d": "Claim a patch of shade within earshot of the fun"
      }
    },
    "q14": {
      "text": "A friend teaches you a new board game.",
      "choices": {
        "a": "Try the move I couldn't pull off last round",
        "b": "Stick with my favorite color piece every time",
        "c": "Invite the other beginner to team up",
        "d": "Watch one round to get the rhythm"
      }
    },
    "q15": {
      "text": "You can run any stall at the neighborhood fair. What's yours?",
      "choices": {
        "a": "A juice stand where I remember returning customers",
        "b": "A surprise shop where even the boxes are clues",
        "c": "A rice ball stand serving just my favorite filling",
        "d": "A ring toss where the line moves like clockwork"
      }
    },
    "q16": {
      "text": "Your favorite song comes on. What moves first?",
      "choices": {
        "a": "Just my toes, keeping time from the cushions",
        "b": "Hum quietly enough to hear everyone else",
        "c": "Practice that finger rhythm I missed yesterday",
        "d": "The chorus hits and my pose happens by itself"
      }
    },
    "q17": {
      "text": "A glass of juice tips over at the table!",
      "choices": {
        "a": "Assign one person the glass and one the towels",
        "b": "Unfurl a napkin with a flourish to break the tension",
        "c": "Offer a dry spot to sit while things dry off",
        "d": "Chase the last drop out of the groove in the table"
      }
    },
    "q18": {
      "text": "The doorbell rings, but you're not expecting a package.",
      "choices": {
        "a": "Finish the line I'm writing before I get up",
        "b": "Spot a familiar face on the screen and wave",
        "c": "Turn down the sound and check the door camera",
        "d": "Try to place the tiny logo on the visitor's cap"
      }
    },
    "q19": {
      "text": "You're at the meeting point. Where is everybody?",
      "choices": {
        "a": "Step back and scan for a second entrance",
        "b": "Check the time and send everyone the map pin",
        "c": "Call the friend most likely to have got lost",
        "d": "Send a photo of me doing the statue's pose"
      }
    },
    "q20": {
      "text": "Only one sock made it back from the laundry.",
      "choices": {
        "a": "Keep looking, including behind the basket",
        "b": "Work out which garment might have carried it off",
        "c": "Leave it in its usual spot till its partner returns",
        "d": "Wear odd socks today. They both feel fine"
      }
    },
    "q21": {
      "text": "How do you thank someone who helped you?",
      "choices": {
        "a": "Our very own ridiculous salute",
        "b": "Give them the good seat and a fresh cup of tea",
        "c": "Finish the repair they've been stuck on",
        "d": "Give them one thing I genuinely love"
      }
    },
    "q22": {
      "text": "A friend has just moved. Which job suits you?",
      "choices": {
        "a": "Bring something good for the empty fridge",
        "b": "Check what they're happy for me to unpack",
        "c": "Scout the neighborhood for a promising place to eat",
        "d": "Get every box into the right room"
      }
    },
    "q23": {
      "text": "A kid asks what the two of you should play.",
      "choices": {
        "a": "Take a magnifying glass on a tiny expedition",
        "b": "Give two stuffed animals very different voices",
        "c": "Sit beside them while they choose their favorite toy",
        "d": "Lie down together and name shapes in the clouds"
      }
    },
    "q24": {
      "text": "Pick a job for cleanup.",
      "choices": {
        "a": "Put my tools back exactly where my hand expects them",
        "b": "Clear a path for everyone carrying things",
        "c": "Walk people out and bring them anything they forgot",
        "d": "Retrieve the last runaway piece from under the table"
      }
    },
    "q25": {
      "text": "A rare quiet day at home. You sit down on the sofa and…",
      "choices": {
        "a": "Sink into the dip that fits me perfectly",
        "b": "Notice a loose button and finally sew it back on",
        "c": "Keep my usual spot, even if someone tries to trade",
        "d": "Pat the cushion next to me to invite someone over"
      }
    },
    "q26": {
      "text": "While you wait for your drink, what catches your eye?",
      "choices": {
        "a": "The reflection in the mirror that shows the whole room",
        "b": "An odd-shaped gadget behind the counter",
        "c": "The order in which the drinks come together",
        "d": "My hilariously stretched face in a spoon"
      }
    },
    "q27": {
      "text": "How would you spend an afternoon with music?",
      "choices": {
        "a": "Build a playlist exactly as long as my walk",
        "b": "Play a whole album by the window",
        "c": "Follow a sound until I learn which instrument made it",
        "d": "Work slowly through the four bars I keep missing"
      }
    },
    "q28": {
      "text": "You've found a café you like. What brings you back?",
      "choices": {
        "a": "I already know who I want to bring",
        "b": "That window seat has a perfect portrait waiting to happen",
        "c": "I'd come back at a quiet hour with my book",
        "d": "Same table, same order, please"
      }
    },
    "q29": {
      "text": "You're about to leave and have one minute to spare.",
      "choices": {
        "a": "Redo the knot that's been slipping all day",
        "b": "Take one last look at my favorite view",
        "c": "Find someone and tell them I loved catching up",
        "d": "Stand back and give my seat a final scan"
      }
    },
    "q30": {
      "text": "Which single photo would you keep from today?",
      "choices": {
        "a": "The strangest seed pod I've ever come across",
        "b": "The group shot with absolutely everyone in it",
        "c": "That one shot where I actually caught the jump",
        "d": "An ordinary afternoon nap in a patch of sun"
      }
    },
    "q31": {
      "text": "Leave a small gift for tomorrow-you. What is it?",
      "choices": {
        "a": "A doodle that will make me laugh when I open it",
        "b": "Get my project within one last step of finished",
        "c": "Put everything I'll need in one pile by the door",
        "d": "Save the best bite for exactly when I want it"
      }
    },
    "q32": {
      "text": "At the end of a good day, how do you drift off?",
      "choices": {
        "a": "In a quiet corner with familiar sounds nearby",
        "b": "Right here, wherever my eyelids start to drop",
        "c": "With one good mystery to look into tomorrow",
        "d": "After saying goodnight to my favorite person"
      }
    }
  }
};

export const dogQuizEn = createDogQuiz("en", DOG_TEXT_EN);
