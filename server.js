require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { error: "Too many requests, please try again later." }
});
app.use(limiter);

// Body parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

const quotes = [
  "Success is where preparation and opportunity meet.",
  "Life rewards the brave.",
  "Difficulties are hidden opportunities.",
  "Dreaming is half of achieving.",
  "Every day is a new beginning.",
  "Those without hope have no tomorrow.",
  "Small steps lead to great journeys.",
  "Love grows when shared.",
  "Thinking is easy, acting is hard; doing is the most valuable.",
  "You cannot change the past, but you can shape today.",
  "The best way to get started is to quit talking and begin doing.",
  "Success is not in what you have, but who you are.",
  "It’s not whether you get knocked down, it’s whether you get up.",
  "Your time is limited, so don’t waste it living someone else’s life.",
  "If you can dream it, you can do it.",

  "“The unexamined life is not worth living.” — Socrates",

  "“Knowing yourself is the beginning of all wisdom.” — Aristotle",

  "“Opinion is the medium between knowledge and ignorance.” — Plato",

  "“No man is free who is not master of himself.” — Epictetus",

  "“You have power over your mind—not outside events.” — Marcus Aurelius",

  "“He who has a why to live can bear almost any how.” — Friedrich Nietzsche",

  "“I think, therefore I am.” — René Descartes",

  "“Life can only be understood backwards; but it must be lived forwards.” — Søren Kierkegaard",

  "“Real knowledge is to know the extent of one’s ignorance.” — Confucius",

  "“The journey of a thousand miles begins with a single step.” — Lao Tzu",

  "“Man is the measure of all things.” — Protagoras",

  "“Happiness depends upon ourselves.” — Aristotle",

  "“Man is condemned to be free.” — Jean-Paul Sartre",

  "“Liberty means responsibility.” — George Bernard Shaw",

  "“Time is the moving image of eternity.” — Plato",

  "“Hell is other people.” — Jean-Paul Sartre",

  "“All men by nature desire to know.” — Aristotle",

  "“Freedom is nothing else but a chance to be better.” — Albert Camus",

  "“One cannot step twice in the same river.” — Heraclitus",

  "“What we achieve inwardly will change outer reality.” — Plutarch",

  "“The greatest wealth is to live content with little.” — Plato",

  "“An eye for an eye will only make the whole world blind.” — Mahatma Gandhi",

  "“Wisdom begins in wonder.” — Socrates",

  "“Man suffers only because he takes seriously what the gods made for fun.” — Alan Watts",

  "“Happiness is not an ideal of reason but of imagination.” — Immanuel Kant",

  "“Man is born free, and everywhere he is in chains.” — Jean-Jacques Rousseau",

  "“Nothing great was ever achieved without enthusiasm.” — Ralph Waldo Emerson",

  "“We are what we repeatedly do. Excellence, then, is not an act, but a habit.” — Aristotle",

  "“History is written by the victors.” — Winston Churchill (often attributed as a philosophical remark)",

  "“Happiness is the highest good.” — Aristotle",

  "“Love is composed of a single soul inhabiting two bodies.” — Aristotle",

  "“To live is to suffer, to survive is to find some meaning in the suffering.” — Friedrich Nietzsche",

  "“Man is nothing else but what he makes of himself.” — Jean-Paul Sartre",

  "“Happiness is only real when shared.” — Christopher McCandless (inspired by Tolstoy & Thoreau)",

  "“Better to be a human dissatisfied than a pig satisfied.” — John Stuart Mill",

  "“Without music, life would be a mistake.” — Friedrich Nietzsche",

  "“There is nothing permanent except change.” — Heraclitus",

  "“Man is a political animal.” — Aristotle",

  "“All cruelty springs from weakness.” — Seneca",

  "“Even while they teach, men learn.” — Seneca",
];

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

// Random quote endpoint
app.get("/quote", (req, res) => {
  try {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    
    if (!quote) {
      return res.status(404).json({ error: "No quote found" });
    }
    
    res.json({ 
      quote: quote,
      timestamp: new Date().toISOString(),
      total: quotes.length
    });
  } catch (error) {
    console.error("Error fetching quote:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

