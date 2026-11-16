from dataclasses import dataclass


@dataclass
class ModelConfig:
    model: str
    provider: str  # "groq", "gemini" or "openrouter"
