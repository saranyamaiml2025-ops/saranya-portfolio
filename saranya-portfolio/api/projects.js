import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

export default async function handler(req, res) {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        tech TEXT NOT NULL
      )
    `;

    const existing = await sql`SELECT id FROM projects LIMIT 1`;

    if (existing.length === 0) {
      await sql`
        INSERT INTO projects (title, description, tech)
        VALUES
        ('AI Student Study Assistant', 'A student-focused web assistant for learning support, study planning, quizzes and note summaries.', 'HTML, CSS, JavaScript, AI'),
        ('AI Insurance Claim Prediction', 'A machine learning project that predicts insurance claim review status.', 'Python, Machine Learning, Random Forest, Streamlit'),
        ('Image Similarity Search Capstone', 'A machine learning project that finds similar images by comparing their visual features.', 'Python, Machine Learning, Streamlit')
      `;
    }

    const projects = await sql`
      SELECT id, title, description, tech
      FROM projects
      ORDER BY id
    `;

    return res.status(200).json(projects);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to load projects" });
  }
}