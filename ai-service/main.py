from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pdfplumber
import spacy

app = FastAPI()

# ✅ ADD THIS CORS BLOCK
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

nlp = spacy.load("en_core_web_sm")

SKILLS_DB = [
    "react", "node.js", "mongodb", "express",
    "javascript", "typescript", "python",
    "java", "docker", "aws", "sql",
    "mysql", "postgresql", "html",
    "css", "git", "redux", "next.js"
]

@app.post("/extract-skills")
async def extract_skills(file: UploadFile = File(...)):

    text = ""

    with pdfplumber.open(file.file) as pdf:
        for page in pdf.pages:
            text += page.extract_text() or ""

    text = text.lower()

    extracted_skills = [
        skill for skill in SKILLS_DB if skill in text
    ]

    return {
        "extracted_skills": extracted_skills
    }