from __future__ import annotations

from pathlib import Path
from typing import Annotated

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.responses import FileResponse

from .schemas import GenerateOptions, GenerateResponse, JobState
from .worker import registry

app = FastAPI(title="Beat-Synced Video Generator", version="1.0.0")

INPUT_DIR = Path("backend/storage/input")
INPUT_DIR.mkdir(parents=True, exist_ok=True)


@app.post("/generate", response_model=GenerateResponse)
async def generate(
    audio: Annotated[UploadFile, File(...)],
    images: Annotated[list[UploadFile], File(...)],
    options: Annotated[str | None, Form()] = None,
) -> GenerateResponse:
    if not images:
        raise HTTPException(status_code=400, detail="At least one image is required")

    job = registry.create_job()
    job_dir = INPUT_DIR / job.job_id
    job_dir.mkdir(parents=True, exist_ok=True)

    audio_path = job_dir / audio.filename
    audio_path.write_bytes(await audio.read())

    image_paths: list[str] = []
    for image in images:
        image_path = job_dir / image.filename
        image_path.write_bytes(await image.read())
        image_paths.append(str(image_path))

    parsed_options = GenerateOptions.model_validate_json(options) if options else GenerateOptions()
    registry.submit(job.job_id, image_paths=image_paths, audio_path=str(audio_path), options=parsed_options)
    return GenerateResponse(job_id=job.job_id, status=job.status)


@app.get("/status/{job_id}", response_model=JobState)
def status(job_id: str) -> JobState:
    state = registry.get(job_id)
    if not state:
        raise HTTPException(status_code=404, detail="Job not found")
    return state


@app.get("/video/{job_id}")
def video(job_id: str) -> FileResponse:
    state = registry.get(job_id)
    if not state:
        raise HTTPException(status_code=404, detail="Job not found")
    if state.status != "done" or not state.output_path:
        raise HTTPException(status_code=409, detail="Job not complete")
    return FileResponse(state.output_path, media_type="video/mp4", filename=f"{job_id}.mp4")
