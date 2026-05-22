rag_app/
├── main.py               # FastAPI app + routes
├── config.py             # Env vars
├── requirements.txt
├── .env.example
└── services/
    ├── llm.py            # Groq model (singleton)
    ├── vector_store.py   # Chroma + embeddings (singleton)
    ├── ingest.py         # File → chunks → Chroma
    └── rag_handler.py    # Retriever + LLM chain