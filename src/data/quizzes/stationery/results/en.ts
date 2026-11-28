import type { QuizResultContent } from "@/lib/type-engine/resolveResult";

export const stationeryResultContentEn: QuizResultContent = {
  "ruler": {
    "displayName": "Ruler",
    "visualKey": "stationery-ruler",
    "variations": {
      "a": {
        "body": "Your travel plans leave time between trains. Enough for somebody to drop an ice cream, even.\n\nYou draw a straight line so the people walking it can afford a detour."
      },
      "b": {
        "body": "Watch your eyes when someone cuts a birthday cake. You’re doing the math, including the birthday kid’s wish for the biggest slice.\n\nFair, in your book, is a little more interesting than equal."
      },
      "c": {
        "body": "The shelf tilts just a little. Everyone’s drinking tea. You’re the only one thinking about the future of those cups.\n\nOne folded scrap under the corner, then back to the conversation. A rescue with very little ceremony."
      }
    },
    "mottos": [
      "A perfect fit includes wiggle room.",
      "The bend is in the plan.",
      "One mark at a time."
    ],
    "good": {
      "typeId": "notebook",
      "reason": "Ruler measures the shelf and Notebook remembers the order. They can find the favorite book even after moving house."
    },
    "bad": {
      "typeId": "pencil",
      "reason": "Ruler lines up the edges. Pencil draws right past them. Their best picture ends up on the table."
    }
  },
  "scissors": {
    "displayName": "Scissors",
    "visualKey": "stationery-scissors",
    "variations": {
      "a": {
        "body": "While everyone is still discussing the ribbon, you’re already holding two just-right lengths.\n\nYou like a clean decision. What the offcuts might become is a surprise you get to keep."
      },
      "b": {
        "body": "You don’t mind a little menu debate. You would like it to end before lunch does.\n\nOnce you pick something, the next person points too. Paper isn’t the only thing you can cut through. An awkward silence works nicely."
      },
      "c": {
        "body": "A canceled plan leaves a funny-shaped afternoon. You know exactly what to do with it. When you say “Beach?” you actually mean the beach.\n\nYour friends may need a moment to go back for sandals."
      }
    },
    "mottos": [
      "Start at the cut edge.",
      "Decision made. Lunch?",
      "Save the offcuts."
    ],
    "good": {
      "typeId": "pencil",
      "reason": "Pencil sketches a strange outline and Scissors cuts it out. They’re still asking what it is as they make another."
    },
    "bad": {
      "typeId": "notebook",
      "reason": "Scissors is ready to snip. Notebook wants the original shape on record. “One quick photo!” is forever just in time."
    }
  },
  "notebook": {
    "displayName": "Notebook",
    "visualKey": "stationery-notebook",
    "variations": {
      "a": {
        "body": "Someone asks when it happened. You remember the place, the weather, and those outrageously sour grapes.\n\nYour memories have pages you can reopen. “Grapes” might genuinely deserve an index entry."
      },
      "b": {
        "body": "You listen quietly. On the way home, the beginning of the conversation clicks into its ending.\n\nYou give a thought time to settle into the page. Tomorrow’s “Oh, one more thing” is often the main event."
      },
      "c": {
        "body": "Same café, same window. Last time there were flowers. Today there’s a cat. Those are two different pages to you.\n\nWhile someone says “We’ve been here before,” you’re already adding a line under Cat."
      }
    },
    "mottos": [
      "There’s room in the margin.",
      "I remember the grapes.",
      "Let the ink settle."
    ],
    "good": {
      "typeId": "stickyNote",
      "reason": "Notebook saves the whole day. Sticky Note marks the bit worth revisiting. They can find the good part in seconds."
    },
    "bad": {
      "typeId": "highlighter",
      "reason": "Notebook loves the surrounding three pages. Highlighter fell for one line. Their book club has two different ideas of closing time."
    }
  },
  "stickyNote": {
    "displayName": "Sticky Note",
    "visualKey": "stationery-sticky-note",
    "variations": {
      "a": {
        "body": "Your mind is covered in little “they’d like that” notes. A new pastry in a shop window calls up exactly one face.\n\nYour gestures are small. Your aim is remarkably good."
      },
      "b": {
        "body": "You’d rather stick “KEYS!” on the door than give a farewell speech. You have a feel for when information becomes useful.\n\nSome mornings there’s a second note below it. “ME TOO.”"
      },
      "c": {
        "body": "A movie title, a corner with a cat, a friend’s next day off. You save little things before they slip by.\n\nEventually the desk looks like a field of yellow flowers. You somehow know which one is which."
      }
    },
    "mottos": [
      "Come back to this bit.",
      "A little note goes a long way.",
      "Keys. Me too."
    ],
    "good": {
      "typeId": "notebook",
      "reason": "Sticky Note catches the punchline and Notebook saves the date. Years later, they can still laugh in exactly the right place."
    },
    "bad": {
      "typeId": "eraser",
      "reason": "Sticky Note leaves a reminder. Eraser reckons it’s all forgiven. After an apology, the fridge door becomes a delicate editorial decision."
    }
  },
  "binderClip": {
    "displayName": "Binder Clip",
    "visualKey": "stationery-binder-clip",
    "variations": {
      "a": {
        "body": "You hear two separate conversations and spot the thing they could become together.\n\nYou hold people in one place without punching holes in the paper. Anyone can slip out when they need to."
      },
      "b": {
        "body": "The trip photos are scenery, lunches, and a surprising number of shoes. You gather the lot and call it “our trip.”\n\nIf a sneaker makes the cover, so be it."
      },
      "c": {
        "body": "You remember who knows what. Seat the person with the question beside the person with the answer and half your job is done.\n\nThe other half is finding yourself a chair."
      }
    },
    "mottos": [
      "Hold together. Skip the holes.",
      "Room for one more sheet.",
      "Save me a chair, too."
    ],
    "good": {
      "typeId": "eraser",
      "reason": "Binder Clip pulls the chairs together. Eraser helps the newcomer settle in. The chat gets going before the name tags come out."
    },
    "bad": {
      "typeId": "scissors",
      "reason": "Just as Binder Clip gathers the stack, Scissors suggests cutting it in half. One team or two? The paperwork has opinions."
    }
  },
  "pencil": {
    "displayName": "Pencil",
    "visualKey": "stationery-pencil",
    "variations": {
      "a": {
        "body": "You put down a line before you know what it’s going to be. Fish or airship? There’s time.\n\nYour ideas arrive as sketches, which is exactly why people feel free to add to them."
      },
      "b": {
        "body": "“Just to see what happens” is how you recruit people. Even the leftovers on toast become a little discovery.\n\nYou generally start writing the recipe halfway through eating the prototype."
      },
      "c": {
        "body": "Change direction halfway and the old line becomes an underdrawing. Your detours tend to turn up something worth keeping.\n\nBefore the signature goes on, there’s already a sequel scribbled in the margin."
      }
    },
    "mottos": [
      "Start with a sketch.",
      "A one-line adventure.",
      "Fish or airship? Later."
    ],
    "good": {
      "typeId": "scissors",
      "reason": "Pencil sketches a what-if and Scissors makes it real. The prototypes are multiplying faster than the table space."
    },
    "bad": {
      "typeId": "ruler",
      "reason": "Every curl Pencil adds sends Ruler looking for a measurable stretch. The finished map has exactly one straight road."
    }
  },
  "eraser": {
    "displayName": "Eraser",
    "visualKey": "stationery-eraser",
    "variations": {
      "a": {
        "body": "When someone trips over a word, you pick up the thread. You make room for a fresh start without putting a spotlight on the slip.\n\nThere may be eraser crumbs. The awkwardness rarely sticks."
      },
      "b": {
        "body": "A big X lands on the calendar and you’re already asking what day works next. With you around, one mistake doesn’t take up the whole page.\n\nYou know how much pressure it takes without rubbing through the paper."
      },
      "c": {
        "body": "A friend misses the same jump three times. Your “Another go?” sounds just as ordinary the third time. Some nights that’s everything.\n\nThere’s a spare do-over in your drawer with your own name on it, too."
      }
    },
    "mottos": [
      "Room for one more go.",
      "Still a good page.",
      "Breathe. It’s a draft again."
    ],
    "good": {
      "typeId": "binderClip",
      "reason": "Eraser makes space for a fresh start and Binder Clip draws the circle together. Even late arrivals get a seat."
    },
    "bad": {
      "typeId": "stickyNote",
      "reason": "Eraser clears the mistake. Sticky Note marks the spot for next time. Two entirely sincere kinds of help end up on the same page."
    }
  },
  "highlighter": {
    "displayName": "Highlighter",
    "visualKey": "stationery-highlighter",
    "variations": {
      "a": {
        "body": "One sentence from a long conversation is still glowing on the way home. You can find it and give it back to the speaker.\n\nColor everything and you just have yellow paper. You save the good ink for one line."
      },
      "b": {
        "body": "Ask you about a trip and the first thing back is the color of the evening sky. The sightseeing tally can wait.\n\nSomehow your listener gets to stand there for a second. The itinerary missed the best landmark."
      },
      "c": {
        "body": "Your friend makes a rice ball. The way they wrap the seaweed is genuinely elegant, and you’re the person who says so.\n\nThere’s no awards ceremony. First prize is already underlined."
      }
    },
    "mottos": [
      "Give one line the glow.",
      "That bit. I love that bit.",
      "Today’s headline is the sky."
    ],
    "good": {
      "typeId": "stickyNote",
      "reason": "Highlighter finds the day’s best line. Sticky Note knows who’d love it. A small delight reaches exactly the right person."
    },
    "bad": {
      "typeId": "notebook",
      "reason": "Highlighter points to one line. Notebook starts two pages earlier. The better the story, the later they are for lunch."
    }
  }
};
