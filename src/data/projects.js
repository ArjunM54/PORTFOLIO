import gimaAiImg from '../assets/gima_ai.jpg';
import semiconductorMlImg from '../assets/semiconductor_ml.jpg';
import happyPackersImg from '../assets/happy_packers.jpg';

export const projectsData = [
  {
    id: 1,
    title: "GIMA AI — AI CHATBOT",
    category: "Generative AI / RAG",
    description: "Conversational AI chatbot supporting document-based question answering with a full RAG pipeline (PDF ingestion, text chunking, vector embeddings, similarity search, and LLM response generation).",
    tags: ["Python", "Streamlit", "Generative AI", "RAG", "LLMs"],
    image: gimaAiImg,
    github: "https://github.com/ArjunM54/Ai_Assistant",
    live: "https://gimaai.streamlit.app/"
  },
  {
    id: 2,
    title: "SEMICONDUCTOR PASS/FAIL PREDICTION",
    category: "Machine Learning",
    description: "Machine learning model predicting semiconductor manufacturing pass/fail outcomes from sensor telemetry data. Performed data preprocessing, feature engineering, and model evaluation.",
    tags: ["Python", "Machine Learning", "Data Analysis", "Scikit-Learn", "Pandas"],
    image: semiconductorMlImg,
    github: "https://github.com/ArjunM54/Semiconductor-ML",
    live: "https://colab.research.google.com/drive/1PA2JfQiD1lKNUfREd5ZKiAVBtQrdRn0h?usp=sharing"
  },
  {
    id: 3,
    title: "HAPPY PACKERS & MOVERS",
    category: "Web Development",
    description: "Professional business website built for a real-world client based on specific requirements, featuring a clean, responsive UI and high-conversion client communication flow.",
    tags: ["React", "JavaScript", "HTML/CSS", "Web Development", "GitHub"],
    image: happyPackersImg,
    github: "https://github.com/ArjunM54/Happy-packers-movers",
    live: "https://happypackersandmoversandlogistics.netlify.app/"
  }
];
