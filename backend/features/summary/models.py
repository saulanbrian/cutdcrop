import datetime
from enum import Enum
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class SummaryStatus(str, Enum):
    PENDING = "pending"
    SUCCESS = "success"
    ERROR = "error"


class Summary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    owner: UUID
    title: str
    cover_url: str | None
    description: str | None
    created_at: datetime.datetime
    document_url: str
    status: SummaryStatus
    content: str | None


class SummaryCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    owner: UUID
    title: str
    document_url: str
    cover_url: str | None = None
    description: str | None = None
    status: SummaryStatus = SummaryStatus.PENDING


class SummaryUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    status: SummaryStatus | None = None
    content: str | None = None
    cover_url: str | None = None
    description: str | None = None
    title: str | None = None