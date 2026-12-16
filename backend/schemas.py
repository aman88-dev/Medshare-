"""Validated request models for the MedShare prototype API."""
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field


class DonationCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    donor: str = Field(min_length=2, max_length=120)
    email: str = Field(
        min_length=6, max_length=160,
        pattern=r"^[^\s@]+@[^\s@]+\.[^\s@]+$",
    )
    medicine: str = Field(min_length=2, max_length=120)
    strength: str = Field(min_length=1, max_length=60)
    category: str = Field(min_length=1, max_length=80)
    form: str = Field(min_length=1, max_length=50)
    quantity: int = Field(ge=1, le=100000)
    expiry: str = Field(pattern=r"^\d{4}-(0[1-9]|1[0-2])$")
    packaging: str = Field(min_length=1, max_length=100)
    notes: str = Field(default="", max_length=500)


class ReviewAction(BaseModel):
    status: Literal["Approved", "Rejected"]


class RequestCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    recipient: str = Field(min_length=2, max_length=120)
    contact: str = Field(
        min_length=6, max_length=160,
        pattern=r"^[^\s@]+@[^\s@]+\.[^\s@]+$",
    )
    medicineId: str = Field(min_length=1, max_length=40)
    medicine: str = Field(min_length=2, max_length=120)
    quantity: int = Field(ge=1, le=100000)
    reason: str = Field(default="", max_length=500)
