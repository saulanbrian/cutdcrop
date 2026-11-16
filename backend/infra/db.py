from functools import lru_cache

from supabase import Client, create_client

from config.env import require_env


@lru_cache(maxsize=1)
def supabase_client() -> Client:
    return create_client(
        require_env("SUPABASE_URL"),
        require_env("SUPABASE_KEY"),
    )


@lru_cache(maxsize=1)
def supabase_admin_client() -> Client:
    """Service-role client — bypasses RLS, so server-side writes need it.

    The publishable key cannot insert into `questions`/`options`: their RLS
    policies require auth.uid(), which a server-side client never has.
    """
    return create_client(
        require_env("SUPABASE_URL"),
        require_env("SUPABASE_SERVICE_KEY"),
    )
