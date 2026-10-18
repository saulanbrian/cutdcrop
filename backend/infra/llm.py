from functools import lru_cache

from google import genai
from openai import OpenAI

from config.env import require_env


@lru_cache(maxsize=1)
def openrouter_client() -> OpenAI:
    return OpenAI(
        api_key=require_env("OPENROUTER_API_KEY"),
        base_url="https://openrouter.ai/api/v1",
        timeout=60.0,
        max_retries=0,
    )


@lru_cache(maxsize=1)
def groq_client() -> OpenAI:
    return OpenAI(
        api_key=require_env("GROQ_API_KEY"),
        base_url="https://api.groq.com/openai/v1",
        timeout=60.0,
        max_retries=0,
    )


@lru_cache(maxsize=1)
def gemini_client() -> genai.Client:
    return genai.Client(api_key=require_env("GEMINI_API_KEY"))


@lru_cache(maxsize=1)
def ollama_settings() -> tuple[str, str]:
    return require_env("OLLAMA_URL"), require_env("OLLAMA_API_KEY")
