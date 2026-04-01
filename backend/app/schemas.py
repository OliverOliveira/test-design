from __future__ import annotations

from enum import Enum
from typing import List, Optional

from pydantic import BaseModel, Field


class JobStatus(str, Enum):
    pending = "pending"
    processing = "processing"
    done = "done"
    error = "error"


class GenerateOptions(BaseModel):
    width: int = Field(default=1280, ge=320, le=3840)
    height: int = Field(default=720, ge=240, le=2160)
    fps: int = Field(default=30, ge=24, le=60)
    duration_seconds: int = Field(default=60, ge=10, le=60)
    transition: str = Field(default="crossfade")
    beat_strategy: str = Field(default="auto")


class GenerateResponse(BaseModel):
    job_id: str
    status: JobStatus


class JobState(BaseModel):
    job_id: str
    status: JobStatus
    progress: float = Field(default=0.0, ge=0.0, le=100.0)
    detail: Optional[str] = None
    output_path: Optional[str] = None


class PipelineInput(BaseModel):
    image_paths: List[str]
    audio_path: str
    options: GenerateOptions
