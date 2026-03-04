/**
 * Sample sentence data for the English Conversation Practice App
 * Organized by difficulty level and category
 */

import { SentenceGroup } from "./types";

export const sentenceGroups: SentenceGroup[] = [
  {
    id: "greetings-beginner",
    title: "Greetings & Introductions",
    description: "Basic greetings and how to introduce yourself",
    difficulty: "beginner",
    category: "Greetings",
    icon: "paperplane.fill",
    sentences: [
      {
        id: "sent-1",
        english: "Hello, how are you?",
        translation: "Hola, ¿cómo estás?",
        explanation:
          "A common greeting used to ask someone how they are doing. It's polite and friendly.",
        category: "Greetings",
        difficulty: "beginner",
      },
      {
        id: "sent-2",
        english: "My name is John.",
        translation: "Mi nombre es John.",
        explanation:
          "Used to introduce yourself. You can also say 'I am John' or 'I'm John' for a more casual tone.",
        category: "Greetings",
        difficulty: "beginner",
      },
      {
        id: "sent-3",
        english: "Nice to meet you.",
        translation: "Mucho gusto.",
        explanation:
          "A polite phrase used when meeting someone for the first time. Shows courtesy and friendliness.",
        category: "Greetings",
        difficulty: "beginner",
      },
      {
        id: "sent-4",
        english: "What is your name?",
        translation: "¿Cuál es tu nombre?",
        explanation:
          "A direct question to ask someone's name. Use 'your' for someone you don't know well.",
        category: "Greetings",
        difficulty: "beginner",
      },
      {
        id: "sent-5",
        english: "Good morning!",
        translation: "¡Buenos días!",
        explanation:
          "A greeting used in the morning (typically before noon). Shows warmth and politeness.",
        category: "Greetings",
        difficulty: "beginner",
      },
    ],
  },
  {
    id: "daily-life-beginner",
    title: "Daily Life Conversations",
    description: "Common phrases for everyday situations",
    difficulty: "beginner",
    category: "Daily Life",
    icon: "house.fill",
    sentences: [
      {
        id: "sent-6",
        english: "How are you today?",
        translation: "¿Cómo estás hoy?",
        explanation:
          "A friendly way to ask someone how their day is going. More specific than just 'How are you?'",
        category: "Daily Life",
        difficulty: "beginner",
      },
      {
        id: "sent-7",
        english: "I'm doing well, thank you.",
        translation: "Estoy bien, gracias.",
        explanation:
          "A polite response to the question 'How are you?' Shows gratitude and positivity.",
        category: "Daily Life",
        difficulty: "beginner",
      },
      {
        id: "sent-8",
        english: "Where do you live?",
        translation: "¿Dónde vives?",
        explanation:
          "A question to ask someone about their place of residence. Common in getting-to-know-you conversations.",
        category: "Daily Life",
        difficulty: "beginner",
      },
      {
        id: "sent-9",
        english: "I live in New York.",
        translation: "Vivo en Nueva York.",
        explanation:
          "A simple statement about where you live. Use 'I live in' + city/country name.",
        category: "Daily Life",
        difficulty: "beginner",
      },
      {
        id: "sent-10",
        english: "What do you do for work?",
        translation: "¿Qué haces para trabajar?",
        explanation:
          "A common question to ask about someone's profession or job. Shows interest in their life.",
        category: "Daily Life",
        difficulty: "beginner",
      },
    ],
  },
  {
    id: "business-intermediate",
    title: "Business Conversations",
    description: "Professional phrases for workplace and business settings",
    difficulty: "intermediate",
    category: "Business",
    icon: "paperplane.fill",
    sentences: [
      {
        id: "sent-11",
        english: "Could you please send me the report by Friday?",
        translation: "¿Podrías enviarme el informe antes del viernes?",
        explanation:
          "A polite request in a professional setting. 'Could you' is more polite than 'Can you'. Use 'by' to indicate a deadline.",
        category: "Business",
        difficulty: "intermediate",
      },
      {
        id: "sent-12",
        english: "I would like to schedule a meeting with you.",
        translation: "Me gustaría programar una reunión contigo.",
        explanation:
          "'Would like' is more formal and polite than 'want'. Common in professional communication.",
        category: "Business",
        difficulty: "intermediate",
      },
      {
        id: "sent-13",
        english: "What are your thoughts on this proposal?",
        translation: "¿Cuál es tu opinión sobre esta propuesta?",
        explanation:
          "A way to ask for someone's opinion in a professional context. Shows respect for their input.",
        category: "Business",
        difficulty: "intermediate",
      },
      {
        id: "sent-14",
        english: "I appreciate your feedback on this project.",
        translation: "Aprecio tu retroalimentación sobre este proyecto.",
        explanation:
          "A professional way to acknowledge and thank someone for their input. Shows professionalism and respect.",
        category: "Business",
        difficulty: "intermediate",
      },
      {
        id: "sent-15",
        english: "Let's touch base next week to discuss the progress.",
        translation: "Hablemos la próxima semana para discutir el progreso.",
        explanation:
          "'Touch base' is a common business phrase meaning to check in or connect. Used for follow-up meetings.",
        category: "Business",
        difficulty: "intermediate",
      },
    ],
  },
  {
    id: "travel-intermediate",
    title: "Travel & Navigation",
    description: "Useful phrases for traveling and getting around",
    difficulty: "intermediate",
    category: "Travel",
    icon: "paperplane.fill",
    sentences: [
      {
        id: "sent-16",
        english: "Where is the nearest train station?",
        translation: "¿Dónde está la estación de tren más cercana?",
        explanation:
          "A practical question when traveling. Use 'Where is' + location to ask for directions.",
        category: "Travel",
        difficulty: "intermediate",
      },
      {
        id: "sent-17",
        english: "How much does a ticket to London cost?",
        translation: "¿Cuánto cuesta un boleto a Londres?",
        explanation:
          "A question to ask about ticket prices. Essential for travel planning.",
        category: "Travel",
        difficulty: "intermediate",
      },
      {
        id: "sent-18",
        english: "I would like to book a hotel room for three nights.",
        translation: "Me gustaría reservar una habitación de hotel por tres noches.",
        explanation:
          "A polite request to book accommodation. Include the number of nights needed.",
        category: "Travel",
        difficulty: "intermediate",
      },
      {
        id: "sent-19",
        english: "Can you recommend a good restaurant nearby?",
        translation: "¿Puedes recomendarme un buen restaurante cerca de aquí?",
        explanation:
          "A way to ask for recommendations. Useful when exploring a new place.",
        category: "Travel",
        difficulty: "intermediate",
      },
      {
        id: "sent-20",
        english: "What time does the museum close?",
        translation: "¿A qué hora cierra el museo?",
        explanation:
          "A practical question about opening/closing times. Use 'What time' + verb to ask about schedules.",
        category: "Travel",
        difficulty: "intermediate",
      },
    ],
  },
  {
    id: "advanced-expressions",
    title: "Advanced Expressions & Idioms",
    description: "Complex phrases and idiomatic expressions for fluent conversation",
    difficulty: "advanced",
    category: "Advanced",
    icon: "paperplane.fill",
    sentences: [
      {
        id: "sent-21",
        english: "I'm afraid I must respectfully disagree with your assessment.",
        translation:
          "Me temo que debo respetuosamente no estar de acuerdo con tu evaluación.",
        explanation:
          "A formal way to express disagreement while maintaining respect. Use 'I'm afraid' to soften the disagreement.",
        category: "Advanced",
        difficulty: "advanced",
      },
      {
        id: "sent-22",
        english: "The crux of the matter is that we need to prioritize efficiency.",
        translation:
          "El punto crucial es que necesitamos priorizar la eficiencia.",
        explanation:
          "'The crux of the matter' means the most important point. Used in formal discussions.",
        category: "Advanced",
        difficulty: "advanced",
      },
      {
        id: "sent-23",
        english: "I would venture to say that this approach is somewhat counterintuitive.",
        translation:
          "Me atrevería a decir que este enfoque es algo contraintuitivo.",
        explanation:
          "'I would venture to say' is a polite way to express an opinion. 'Counterintuitive' means contrary to what you'd expect.",
        category: "Advanced",
        difficulty: "advanced",
      },
      {
        id: "sent-24",
        english: "This proposal has merit, albeit with some reservations.",
        translation: "Esta propuesta tiene mérito, aunque con algunas reservas.",
        explanation:
          "'Albeit' means 'although' and is used in formal writing. Shows balanced thinking.",
        category: "Advanced",
        difficulty: "advanced",
      },
      {
        id: "sent-25",
        english: "I appreciate the nuance you've brought to this discussion.",
        translation: "Aprecio el matiz que has aportado a esta discusión.",
        explanation:
          "'Nuance' refers to subtle differences or details. Shows sophisticated understanding.",
        category: "Advanced",
        difficulty: "advanced",
      },
    ],
  },
];
