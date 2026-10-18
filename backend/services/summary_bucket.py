from infra.db import supabase_client

BUCKET = "summary_bucket"


def download_document(path: str) -> bytes:
    return supabase_client().storage.from_(BUCKET).download(path)
