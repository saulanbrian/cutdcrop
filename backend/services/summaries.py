from features.summary.models import Summary, SummaryUpdate
from infra.db import supabase_client


def get_summary(summary_id: str) -> Summary | None:
    response = (
        supabase_client()
        .table("summaries")
        .select("*")
        .eq("id", summary_id)
        .limit(1)
        .execute()
    )
    if not response.data:
        return None
    return Summary.model_validate(response.data[0])


def update_summary(summary_id: str, updates: SummaryUpdate) -> None:
    update_data = updates.model_dump(exclude_unset=True, mode="json")
    if not update_data:
        return
    supabase_client().table("summaries").update(update_data).eq("id", summary_id).execute()
