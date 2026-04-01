from __future__ import annotations

from dataclasses import dataclass


@dataclass
class EffectConfig:
    transition: str = "crossfade"
    transition_duration: float = 0.3
    zoom_strength: float = 0.12
    bounce_strength: float = 0.03


def ffmpeg_filter_for_transition(config: EffectConfig, offset: float) -> str:
    transition = config.transition
    duration = config.transition_duration
    return f"xfade=transition={transition}:duration={duration}:offset={offset}"
