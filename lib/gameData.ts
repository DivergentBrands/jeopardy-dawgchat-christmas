export type CategoryColor = "maroon" | "green";

export interface Clue {
  value: 100 | 200 | 300 | 400 | 500 | 600;
  question: string;
  answer: string;
}

export interface Category {
  name: string;
  color: CategoryColor;
  clues: Clue[];
}

export const categories: Category[] = [
  {
    name: "Trips",
    color: "maroon",
    clues: [
      {
        value: 100,
        question: "Who got pulled over for speeding and blamed the car?",
        answer: "Miranda",
      },
      {
        value: 200,
        question:
          "At whose wedding in Mexico did way too many people get stuck in an elevator?",
        answer: "Jordyn",
      },
      {
        value: 300,
        question:
          "Erica went missing at a bachelorette party. Where was she found, and who checked her pulse?",
        answer: "The RV. Jordyn checked her pulse.",
      },
      {
        value: 400,
        question:
          "Who wasn't at the beach when everyone got tramp stamp hennas?\n\nErica, Caitlin, Meagan, or Miranda",
        answer: "Miranda",
      },
      {
        value: 500,
        question: "Who kicked sand on people and started a fight at the US Open?",
        answer: "Jordyn",
      },
      {
        value: 600,
        question: "Whose mom was involved in the Jacuzzi incident?",
        answer: "Miranda",
      },
    ],
  },
  {
    name: "High School",
    color: "green",
    clues: [
      {
        value: 100,
        question: "Where did half of us drive to put alien stickers on Megan's car?",
        answer: "Applebee's",
      },
      {
        value: 200,
        question: "Which two friends were known for lap dances on party buses?",
        answer: "Erica and Caitlin",
      },
      {
        value: 300,
        question: "What holiday was it when the Tenorios punched a hole in Joel's ceiling?",
        answer: "New Year's",
      },
      {
        value: 400,
        question:
          "Who had her lips sucked purple and made out with someone in the same room as Ted the turtle?",
        answer: "Livi",
      },
      {
        value: 500,
        question: "Who missed graduation practice?",
        answer: "Erica",
      },
      {
        value: 600,
        question: "Who bleached her parents' bed, and her stepdad ended up at urgent care?",
        answer: "Meagan",
      },
    ],
  },
  {
    name: "Ex's",
    color: "maroon",
    clues: [
      {
        value: 100,
        question: "Whose ex wrote her a song about four-leaf clovers?",
        answer: "Jordyn",
      },
      {
        value: 200,
        question: "Who moved to another state with her ex?",
        answer: "Megan",
      },
      {
        value: 300,
        question: "Whose ex is a convicted felon serving time in prison?",
        answer: "Caitlin",
      },
      {
        value: 400,
        question: "Who slapped her ex in the main hallway at Gilbert High?",
        answer: "Jordyn",
      },
      {
        value: 500,
        question: "Which friend had “intimental sex” with her now-husband?",
        answer: "Miranda",
      },
      {
        value: 600,
        question:
          "Who earned the nickname Brown Thumb after fingering her ex's butthole?",
        answer: "Davi",
      },
    ],
  },
  {
    name: "Guess Who",
    color: "green",
    clues: [
      {
        value: 100,
        question: "Whose childhood home had a smash room?",
        answer: "Caitlin's",
      },
      {
        value: 200,
        question: "Who threw her promise ring off a balcony?",
        answer: "Jordyn",
      },
      {
        value: 300,
        question:
          "Who left the shower running the whole time she snuck over to a boy's house?",
        answer: "Caitlin",
      },
      {
        value: 400,
        question:
          "Who had Jordyn cook dinner for her now-husband so she could pretend she knew how to cook?",
        answer: "Meagan",
      },
      {
        value: 500,
        question:
          "Who once tried to get the boys' attention by flipping her hair at Sunsplash?",
        answer: "Caitlin",
      },
      {
        value: 600,
        question: "Who got bit at a pool party?",
        answer: "Jordyn",
      },
    ],
  },
  {
    name: "Misc",
    color: "maroon",
    clues: [
      {
        value: 100,
        question: "What color did Miranda declare immature?",
        answer: "PURPLE",
      },
      {
        value: 200,
        question: "Whose door handle did Adam pee on?",
        answer: "Megan",
      },
      {
        value: 300,
        question: "What did Jordyn throw at Caitlin?",
        answer: "Tampons",
      },
      {
        value: 400,
        question:
          "Which of these has never been the group chat name?\n\nForeskins, Dawgchat, Wolfpack, or The bros",
        answer: "The bros",
      },
      {
        value: 500,
        question: "At whose wedding did Erica turn into a magical seamstress?",
        answer: "Meagan's",
      },
      {
        value: 600,
        question: "Who is known for sexting?",
        answer: "Miranda",
      },
    ],
  },
];

export const finalJeopardy = {
  question: "What is the current name of our group chat?",
  answer: "DAWGCHAT",
};
