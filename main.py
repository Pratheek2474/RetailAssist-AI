from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services.rag_handler import handle_query
from services.ingest import ingest_file
from services.history import load_history, save_message

app = FastAPI(title="RAG Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class PromptRequest(BaseModel):
    prompt: str


class IngestRequest(BaseModel):
    file_path: str


@app.post("/query")
def query(req: PromptRequest):
    response = handle_query(req.prompt)
    save_message(req.prompt, response)
    return {"prompt": req.prompt, "response": response}



@app.get("/history")
def history():
    return load_history()


@app.delete("/history")
def clear_history():
    from services.history import clear_history as _clear
    _clear()
    return {"message": "History cleared"}


@app.post("/ingest")
def ingest(req: IngestRequest):
    try:
        count = ingest_file(req.file_path)
        return {"file": req.file_path, "chunks_ingested": count}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))