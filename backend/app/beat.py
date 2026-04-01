from __future__ import annotations

from dataclasses import dataclass
from typing import List


@dataclass
class BeatResult:
    bpm: float
    beats: List[float]


def _linspace(start: float, stop: float, count: int) -> List[float]:
    if count <= 1:
        return [start]
    step = (stop - start) / (count - 1)
    return [start + i * step for i in range(count)]


def detect_beats(audio_path: str, duration_seconds: int) -> BeatResult:
    """Detect beats using librosa when available, fallback to uniform grid."""
    try:
        import librosa  # type: ignore

        y, sr = librosa.load(audio_path, sr=None, mono=True, duration=duration_seconds)
        tempo, beat_frames = librosa.beat.beat_track(y=y, sr=sr)
        beat_times = librosa.frames_to_time(beat_frames, sr=sr).tolist()
        beat_times = [float(t) for t in beat_times if 0 <= t <= duration_seconds]
        if not beat_times:
            raise ValueError("No clear beats detected")
        return BeatResult(bpm=float(tempo), beats=beat_times)
    except Exception:
        bpm = 120.0
        step = 60.0 / bpm
        beats = []
        t = 0.0
        while t < duration_seconds:
            beats.append(round(t, 6))
            t += step
        return BeatResult(bpm=bpm, beats=beats)


def map_image_intervals(image_count: int, beats: List[float], duration_seconds: int) -> List[tuple[float, float]]:
    if image_count <= 0:
        return []

    if len(beats) < image_count:
        points = _linspace(0.0, float(duration_seconds), image_count + 1)
        return [(points[i], points[i + 1]) for i in range(image_count)]

    intervals: List[tuple[float, float]] = []
    for i in range(image_count):
        start = beats[i] if i < len(beats) else (i / image_count) * duration_seconds
        end = beats[i + 1] if i + 1 < len(beats) else float(duration_seconds)
        intervals.append((float(start), float(end)))

    last_start, _ = intervals[-1]
    intervals[-1] = (last_start, float(duration_seconds))
    return intervals
