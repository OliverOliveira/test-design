from __future__ import annotations

import os
import subprocess
from pathlib import Path
from typing import List

from .beat import detect_beats, map_image_intervals
from .effects import EffectConfig
from .schemas import GenerateOptions, PipelineInput


def build_slideshow_file(image_paths: List[str], intervals: List[tuple[float, float]], temp_dir: Path) -> Path:
    slideshow = temp_dir / "slideshow.txt"
    with slideshow.open("w", encoding="utf-8") as fh:
        for image_path, (start, end) in zip(image_paths, intervals):
            duration = max(end - start, 0.05)
            fh.write(f"file '{os.path.abspath(image_path)}'\n")
            fh.write(f"duration {duration:.6f}\n")
        fh.write(f"file '{os.path.abspath(image_paths[-1])}'\n")
    return slideshow


def render_video(data: PipelineInput, output_path: str) -> str:
    options: GenerateOptions = data.options
    temp_dir = Path(output_path).parent
    temp_dir.mkdir(parents=True, exist_ok=True)

    beat_result = detect_beats(data.audio_path, options.duration_seconds)
    intervals = map_image_intervals(len(data.image_paths), beat_result.beats, options.duration_seconds)

    if not intervals:
        raise ValueError("No images were provided")

    slideshow_file = build_slideshow_file(data.image_paths, intervals, temp_dir)
    _ = EffectConfig(transition=options.transition)

    cmd = [
        "ffmpeg",
        "-y",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        str(slideshow_file),
        "-i",
        data.audio_path,
        "-t",
        str(options.duration_seconds),
        "-vf",
        f"fps={options.fps},scale={options.width}:{options.height}:force_original_aspect_ratio=decrease,pad={options.width}:{options.height}:(ow-iw)/2:(oh-ih)/2",
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-shortest",
        output_path,
    ]
    subprocess.run(cmd, check=True, capture_output=True)
    return output_path
