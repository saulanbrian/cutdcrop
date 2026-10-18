from dataclasses import dataclass


@dataclass
class ModelConfig:
    model: str
    provider: str  # "groq", "openrouter", "gemini" or "ollama"
