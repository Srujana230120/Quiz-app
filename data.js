const quizzes = [
  {
    id: "tech-1",
    title: "Software Engineering 101",
    description: "Test your fundamental knowledge of programming and architecture.",
    icon: "💻",
    questions: [
      { id: "q1", text: "What does HTML stand for?", options: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Tool Multi Language", "Hyperlink and Text Markup Language"], correctOptionIndex: 1 },
      { id: "q2", text: "What is the time complexity of a binary search?", options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"], correctOptionIndex: 2 },
      { id: "q3", text: "Which language is primarily used for Android app development?", options: ["Swift", "Kotlin", "Objective-C", "Ruby"], correctOptionIndex: 1 }
    ]
  },
  {
    id: "science-1",
    title: "General Science",
    description: "Explore the mysteries of the universe from physics to biology.",
    icon: "🔬",
    questions: [
      { id: "q1", text: "What is the chemical symbol for Gold?", options: ["Au", "Ag", "Go", "Gd"], correctOptionIndex: 0 },
      { id: "q2", text: "Which planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Saturn"], correctOptionIndex: 2 },
      { id: "q3", text: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Quartz"], correctOptionIndex: 2 }
    ]
  },
  {
    id: "arts-1",
    title: "Pop Culture & Arts",
    description: "A fun mix of movies, music, and recognizable masterpieces.",
    icon: "🎭",
    questions: [
      { id: "q1", text: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"], correctOptionIndex: 2 },
      { id: "q2", text: "Which movie won the first Academy Award for Best Animated Feature?", options: ["Toy Story", "Shrek", "Finding Nemo", "Monsters, Inc."], correctOptionIndex: 1 },
      { id: "q3", text: "What is the name of the fictional African country in Black Panther?", options: ["Genosha", "Wakanda", "Zamunda", "Latveria"], correctOptionIndex: 1 }
    ]
  }
];
