from __future__ import annotations

import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Dict
from uuid import uuid4

from .pipeline import render_video
from .schemas import GenerateOptions, JobState, JobStatus, PipelineInput


class JobRegistry:
    def __init__(self) -> None:
        self._jobs: Dict[str, JobState] = {}
        self._lock = threading.Lock()
        self._pool = ThreadPoolExecutor(max_workers=2)

    def create_job(self) -> JobState:
        job_id = str(uuid4())
        state = JobState(job_id=job_id, status=JobStatus.pending, progress=0)
        with self._lock:
            self._jobs[job_id] = state
        return state

    def get(self, job_id: str) -> JobState | None:
        with self._lock:
            return self._jobs.get(job_id)

    def submit(self, job_id: str, image_paths: list[str], audio_path: str, options: GenerateOptions) -> None:
        self._pool.submit(self._run, job_id, image_paths, audio_path, options)

    def _run(self, job_id: str, image_paths: list[str], audio_path: str, options: GenerateOptions) -> None:
        with self._lock:
            self._jobs[job_id].status = JobStatus.processing
            self._jobs[job_id].progress = 15

        output_path = Path("backend/storage/output") / f"{job_id}.mp4"
        data = PipelineInput(image_paths=image_paths, audio_path=audio_path, options=options)

        try:
            render_video(data, str(output_path))
            with self._lock:
                self._jobs[job_id].status = JobStatus.done
                self._jobs[job_id].progress = 100
                self._jobs[job_id].output_path = str(output_path)
        except Exception as exc:
            with self._lock:
                self._jobs[job_id].status = JobStatus.error
                self._jobs[job_id].detail = str(exc)


registry = JobRegistry()
