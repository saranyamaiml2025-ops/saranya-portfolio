export default function handler(req, res) {
  res.status(200).json([
    {
      id: 1,
      title: "AI Student Study Assistant",
      description: "A student-focused web assistant for learning support, study planning, quizzes and note summaries.",
      tech: "HTML, CSS, JavaScript, AI"
    },
    {
      id: 2,
      title: "AI Insurance Claim Prediction",
      description: "A machine learning project that predicts insurance claim review status.",
      tech: "Python, Machine Learning, Random Forest, Streamlit"
    },
    {
      id: 3,
      title: "Image Similarity Search Capstone",
      description: "A machine learning project that finds similar images by comparing their visual features.",
      tech: "Python, Machine Learning, Streamlit"
    }
  ]);
}