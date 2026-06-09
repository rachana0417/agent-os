import os
import requests
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_URL = "https://api.groq.com/openai/v1/chat/completions"
HEADERS = {
    "Authorization": f"Bearer {GROQ_API_KEY}",
    "Content-Type": "application/json"
}

def call_groq(prompt: str) -> str:
    payload = {
        "model": "llama-3.3-70b-versatile",
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0.7,
        "max_tokens": 2048
    }
    response = requests.post(GROQ_URL, headers=HEADERS, json=payload)
    return response.json()["choices"][0]["message"]["content"]

def research_agent(task: str) -> str:
    prompt = f"""You are a Research Agent. Gather all relevant information to complete this task.

Task: {task}

Provide:
1. Key concepts and background
2. Best approaches and methodologies
3. Relevant tools and technologies
4. Potential challenges and solutions

Be thorough and detailed."""
    return call_groq(prompt)

def code_agent(task: str, research: str) -> str:
    prompt = f"""You are an Expert Code Agent. Write complete, working code.

Task: {task}

Research context:
{research}

Write complete production-ready code with:
1. Full implementation (not pseudocode)
2. Error handling
3. Comments explaining key parts
4. Example usage

Return ONLY the code with comments."""
    return call_groq(prompt)

def review_agent(task: str, code: str) -> str:
    prompt = f"""You are a Senior Code Review Agent. Review and improve this code.

Original Task: {task}

Code to review:
{code}

Provide:
1. Code quality score (0-100)
2. Bugs or issues found
3. Security concerns
4. Performance improvements
5. Improved version of the code"""
    return call_groq(prompt)

def orchestrator(task: str):
    steps = []

    steps.append({"agent": "Research Agent", "status": "running", "output": ""})
    research = research_agent(task)
    steps[-1]["status"] = "done"
    steps[-1]["output"] = research
    yield steps.copy()

    steps.append({"agent": "Code Agent", "status": "running", "output": ""})
    code = code_agent(task, research)
    steps[-1]["status"] = "done"
    steps[-1]["output"] = code
    yield steps.copy()

    steps.append({"agent": "Review Agent", "status": "running", "output": ""})
    review = review_agent(task, code)
    steps[-1]["status"] = "done"
    steps[-1]["output"] = review
    yield steps.copy()