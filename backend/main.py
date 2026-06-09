from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
from agents import orchestrator
import json

app = FastAPI(title="Agent OS", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TaskRequest(BaseModel):
    task: str

@app.get("/")
def root():
    return {"message": "Agent OS is running ✅"}

@app.post("/run-task")
def run_task(request: TaskRequest):
    results = []
    for steps in orchestrator(request.task):
        results = steps
    return {"task": request.task, "results": results}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)