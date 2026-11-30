import { createCampGearQuiz, type CampGearText } from "./definition";

/** Display text only — judgement data lives in CAMP_GEAR_SCORING. */
const CAMP_GEAR_TEXT_EN: CampGearText = {
  title: "What Camping Gear Are You?",
  questions: {
    q01: {
      text: "You’ve arrived at the campsite! What do you do first?",
      choices: {
        a: "Look around and figure out the setup plan",
        b: "Start unloading. We’ll figure it out as we go",
        c: "Get everyone together and start setting up",
        d: "Set up my chair first. Priorities.",
      },
    },
    q02: {
      text: "You can’t figure out how to pitch the tent.",
      choices: {
        a: "Study the structure and work it out",
        b: "Gather everyone around the diagram. “I think it goes like this!” Give it a go together.",
        c: "Find the other person stuck on this step and ask for help together.",
        d: "Take a break first. The tent isn’t going anywhere.",
      },
    },
    q03: {
      text: "What’s your favorite part of camping?",
      choices: {
        a: "A quiet morning by myself",
        b: "That bit of the evening when I light the lantern and someone pulls up a chair.",
        c: "The moment I crawl into my sleeping bag",
        d: "Hearing the log I just added crackle while we’re all sitting around the fire.",
      },
    },
    q04: {
      text: "Someone nearby is struggling to hammer in a tent peg.",
      choices: {
        a: "Quietly give them a hand",
        b: "Show them a better way to do it",
        c: "“Oh, stubborn ground? My favorite.” Take a turn with the mallet.",
        d: "Cheer them on silently from my chair",
      },
    },
    q05: {
      text: "Suddenly, it starts raining. What now?",
      choices: {
        a: "Get everyone’s gear somewhere dry",
        b: "Assess the situation and deal with what matters first",
        c: "“Camping in the rain is fun too!”",
        d: "Wait it out in the tent. “Room for one more in here.”",
      },
    },
    q06: {
      text: "Camp is packed up. What’s your final move?",
      choices: {
        a: "Go home. Sleep. That is the entire plan.",
        b: "“So… when’s the next camping trip?”",
        c: "Help anyone who’s still packing",
        d: "Do one last check for anything left behind",
      },
    },
    q07: {
      text: "You just got to the campsite! What's the first thing you do?",
      choices: {
        a: "Put out a chair and sit down. Setup can wait.",
        b: "Start a fire. Everything else can wait.",
        c: "Unload everything and line it up in the order I'll need it.",
        d: "Ask, \"How about this spot?\" and check out the vibe together.",
      },
    },
    q08: {
      text: "How do you pick where to pitch the tent?",
      choices: {
        a: "Pick somewhere everyone will be comfortable.",
        b: "The most important question: Will I sleep well here?",
        c: "Find a spot that feels right and say, \"This'll work!\"",
        d: "Check the slope, drainage, and wind direction—just to be safe.",
      },
    },
    q09: {
      text: "Setup is done... but there's one mysterious part left over.",
      choices: {
        a: "Show everyone and ask, \"Any idea what this is?\"",
        b: "Compare it with the diagram. If I can spot where it goes, I’ll fit it now.",
        c: "Uh... spare part?",
        d: "Something is definitely wrong. I need to figure out where it belongs.",
      },
    },
    q10: {
      text: "The peg absolutely refuses to go in!",
      choices: {
        a: "Get everyone to give me a countdown. One more go!",
        b: "Sit down for a second. From here I can see a softer patch of ground.",
        c: "Check the ground and try a different spot or angle.",
        d: "Give the hammer a rest and look at the tip of the peg. Bent? Time for a fresh one.",
      },
    },
    q11: {
      text: "Setup is taking way longer than planned.",
      choices: {
        a: "Figure out what's left and reorganize the order.",
        b: "“We’ve got all day.” Make sure the one who’s rushing gets a breather too.",
        c: "Finish the important stuff first.",
        d: "Just keep moving. I'll think while I work.",
      },
    },
    q12: {
      text: "Setup is finally done! What do you want to do first?",
      choices: {
        a: "Do one last check to make sure we didn't forget anything.",
        b: "Finish my sleeping setup and flop down.",
        c: "Dash for the cooler. I’ve been waiting to crack open that first drink together!",
        d: "Admire the campsite, take some photos, and hang out.",
      },
    },
    q13: {
      text: "Suddenly, it starts raining!",
      choices: {
        a: "“Hey, our campsite has a creek now!” Rally the crew to rearrange things.",
        b: "Tarp first! Wave everyone over. “Still dry under here!”",
        c: "Get anything that can't get wet under cover first.",
        d: "Listen to the rain for a bit. That drumming on the tarp is actually pretty great.",
      },
    },
    q14: {
      text: "You forgot something fairly important.",
      choices: {
        a: "Look through what I brought and find a substitute.",
        b: "I have a feeling we'll survive without it.",
        c: "If I can buy one nearby, I'll go get it.",
        d: "Trim the plan down to what everyone needs. We can take it easy today.",
      },
    },
    q15: {
      text: "The wind picks up and everything is about to fly away!",
      choices: {
        a: "Run straight to whatever looks most dangerous.",
        b: "Look around and start calling out, \"Can you grab that?\"",
        c: "Secure anything that looks even remotely capable of flying.",
        d: "I can’t catch everything. Figure out what’s closest to people and secure that first.",
      },
    },
    q16: {
      text: "A piece of camping gear suddenly breaks.",
      choices: {
        a: "Check how it's built and see if I can repair it.",
        b: "Guess we're camping without it today.",
        c: "Ask what everyone needed it for, then work out what else we could use.",
        d: "MacGyver it back to life with whatever's nearby.",
      },
    },
    q17: {
      text: "When you're cooking at camp, you're the type to...",
      choices: {
        a: "Make everyone taste-test while I'm cooking.",
        b: "Check the ingredients first so nobody gets stuck with something they can’t eat.",
        c: "If everyone ends up full, I'd call that a success.",
        d: "Get way too excited the moment there's fire involved.",
      },
    },
    q18: {
      text: "The recipe says, \"Low heat for 10 minutes.\"",
      choices: {
        a: "More heat means food sooner.",
        b: "Mostly follow it, but adjust as needed.",
        c: "“How’s yours looking?” Peek at the next pot and adjust my flame.",
        d: "As long as it doesn't burn, we're good.",
      },
    },
    q19: {
      text: "You accidentally made way too much food.",
      choices: {
        a: "That's tomorrow-me's problem.",
        b: "If everyone eats enough, it'll disappear!",
        c: "Figure out how to store it or use it for breakfast tomorrow.",
        d: "Call out, \"Anyone want more?\"",
      },
    },
    q20: {
      text: "Dinner didn't quite turn out as planned.",
      choices: {
        a: "Taste it, figure out what’s missing, and get fired up for round two.",
        b: "\"You know what? This actually works!\" Eat it together anyway.",
        c: "It's camp food. Everything tastes better outside.",
        d: "I need to know what went wrong.",
      },
    },
    q21: {
      text: "You're sitting around the campfire. What are you doing?",
      choices: {
        a: "Casually checking that everyone's comfortable.",
        b: "Quietly watching the fire. That's the best part.",
        c: "If I get sleepy, I'm perfectly happy dozing off right here.",
        d: "Enjoying the conversation more than anything.",
      },
    },
    q22: {
      text: "At night, you hear a mysterious rustle nearby.",
      choices: {
        a: "Grab a light and check the area.",
        b: "Go see what it was.",
        c: "“Did you hear that?!” Get excited in a whisper. We’ve got a new camp story.",
        d: "Whisper, “Might’ve been my stomach,” and share a quiet laugh.",
      },
    },
    q23: {
      text: "The stars are ridiculously beautiful tonight.",
      choices: {
        a: "Open a stargazing app and start asking, \"What constellation is that?\"",
        b: "Go find the spot with the best view.",
        c: "Call everyone over. \"Come look at this!\"",
        d: "Wish I could see all this without leaving my sleeping bag.",
      },
    },
    q24: {
      text: "It's about time for bed.",
      choices: {
        a: "Leave a spare blanket out for whoever gets up first in the chilly morning.",
        b: "Stay up and talk just a little longer.",
        c: "Finally. I've been waiting for this.",
        d: "“One last look at the stars?” I’m already on my feet.",
      },
    },
    q25: {
      text: "You're going camping with a complete beginner.",
      choices: {
        a: "Don't make them do anything. If they're having fun, that's enough.",
        b: "Tell them the few things they're most likely to struggle with.",
        c: "Explain the overall plan first so they know what to expect.",
        d: "They'll learn by doing. Let's just do it together!",
      },
    },
    q26: {
      text: "Someone is struggling to pitch their tent.",
      choices: {
        a: "Explain what to do while putting it together with them.",
        b: "Figure out exactly where they're stuck and help with that part.",
        c: "\"Here, let me help!\" Jump in and power through it together.",
        d: "Take over another task so they don't have to rush.",
      },
    },
    q27: {
      text: "Everyone disagrees about dinner. What now?",
      choices: {
        a: "It all sounds good. Give me a nudge when you’ve picked. Just resting my eyes.",
        b: "\"Okay, let's make this!\" Somebody has to decide.",
        c: "Find an option everyone can live with.",
        d: "Sort out the constraints and suggest the most practical option.",
      },
    },
    q28: {
      text: "One person looks a little tired.",
      choices: {
        a: "Casually check in: \"You doing okay?\"",
        b: "Do a little extra myself so we can finish sooner.",
        c: "Take a break with them. Resting is part of camping too.",
        d: "Adjust the plan and make some time for a break.",
      },
    },
    q29: {
      text: "You're buying a new piece of camping gear. How do you choose?",
      choices: {
        a: "Pick the one that makes me excited to use it.",
        b: "Something I can lounge under, with room for company if it rains.",
        c: "If it makes camping more comfortable, that's the one.",
        d: "Research the specs and reviews. A lot.",
      },
    },
    q30: {
      text: "Your camping gear collection keeps growing.",
      choices: {
        a: "If it still fits in storage, we don't have a problem.",
        b: "Go through everything and figure out what I actually need.",
        c: "Keep the gear we actually use so I can get to what we need in a pinch.",
        d: "The next thing I want to try is already in my basket. Finding shelf space is a job for future me.",
      },
    },
    q31: {
      text: "What's your ideal campsite setup?",
      choices: {
        a: "A place where everyone naturally ends up hanging out together.",
        b: "A setup where once I sit down, I never have to stand up again.",
        c: "A layout where anyone can find the gear they need, even after dark.",
        d: "A lively setup where I can actually use and play with my gear.",
      },
    },
    q32: {
      text: "What does camping mean to you?",
      choices: {
        a: "A place to try things I don't get to do in everyday life.",
        b: "A place to create my own little home in nature.",
        c: "A place to enjoy doing things my own way.",
        d: "A place to relax with the people I care about.",
      },
    },
  },
};

export const campGearQuizEn = createCampGearQuiz("en", CAMP_GEAR_TEXT_EN);
