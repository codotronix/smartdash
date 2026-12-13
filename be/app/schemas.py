from typing import Any, Literal

from pydantic import BaseModel, Field

DateRangeKey = Literal["7D", "30D", "90D", "6M"]


class LoginRequest(BaseModel):
    email: str
    password: str = "demo"


class DemoUserOut(BaseModel):
    id: str
    email: str
    name: str
    title: str
    role: str
    assignedCountry: str | None = None
    assignedStoreId: str | None = None


class UserOut(BaseModel):
    id: str
    email: str
    name: str
    title: str
    avatar: str
    role: str
    assignedCountry: str | None = None
    assignedStoreId: str | None = None
    preferences: dict[str, Any] = Field(default_factory=dict)


class LoginResponse(BaseModel):
    token: str
    user: UserOut


class BatchedComponentSpec(BaseModel):
    componentId: str
    templateId: str
    fieldNames: list[str]


class BatchedRetailRequest(BaseModel):
    dateRange: DateRangeKey = "30D"
    countryCode: str | None = None
    storeId: str | None = None
    components: list[BatchedComponentSpec]
