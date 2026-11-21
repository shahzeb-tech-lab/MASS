from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.concurrency import run_in_threadpool
from pydantic import ValidationError
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from ai.rag.vector_store import initialize_vector_store
from backend.api.ai_routes import router as ai_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    await run_in_threadpool(initialize_vector_store)
    yield


app = FastAPI(
    title="AI Executive Assistant API",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(ai_router)


def get_optional_db():
    try:
        from backend.core.database import get_db
    except (ValidationError, SQLAlchemyError, ImportError) as error:
        raise HTTPException(503, "Database is not configured.") from error
    yield from get_db()

@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/health/db")
def database_health_check(db: Annotated[Session, Depends(get_optional_db)]):
    try:
        result = db.execute(text("SELECT 1")).scalar()
    except SQLAlchemyError as error:
        raise HTTPException(503, "Database is unavailable.") from error

    return {
        "status": "ok",
        "database": result,
    }
