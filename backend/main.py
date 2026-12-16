"""FastAPI service for the MedShare classroom prototype.

All state is in memory. Review actions are simulated and do not establish
medicine safety, legal eligibility, pharmacist credentials, or availability.
"""
from copy import deepcopy

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
from fastapi.staticfiles import StaticFiles

import data
from schemas import DonationCreate, RequestCreate, ReviewAction

app = FastAPI(
    title="MedShare Prototype API",
    description=(
        "In-memory API for an educational prototype. No real medicine "
        "transactions, safety checks, or professional verification occur."
    ),
    version="2.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5173",
        "http://localhost:5173",
        "http://127.0.0.1:4173",
        "http://localhost:4173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH", "OPTIONS"],
    allow_headers=["Content-Type"],
)


def app_state():
    """Return a snapshot so callers cannot mutate module state by reference."""
    return {
        "medicines": deepcopy(data.MEDICINES),
        "donations": deepcopy(data.DONATIONS),
        "requests": deepcopy(data.REQUESTS),
    }


def next_id(records, prefix):
    numbers = []
    for record in records:
        value = record.get("id", "")
        if value.startswith(prefix + "-"):
            try:
                numbers.append(int(value.rsplit("-", 1)[1]))
            except ValueError:
                continue
    return f"{prefix}-{max(numbers, default=prefix_start(prefix)) + 1}"


def prefix_start(prefix):
    return {"MED": 100, "DON": 200, "REQ": 300}.get(prefix, 0)


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "application": "MedShare Prototype API",
        "storage": "in-memory",
        "version": app.version,
    }


@app.get("/api/state")
def get_state():
    return app_state()


@app.get("/api/inventory")
def get_inventory(
    search: str | None = Query(default=None, max_length=120),
    category: str | None = Query(default=None, max_length=80),
):
    items = data.MEDICINES
    if search:
        term = search.casefold().strip()
        items = [
            item for item in items
            if term in f"{item['name']} {item['strength']} {item['category']}".casefold()
        ]
    if category and category != "All":
        items = [item for item in items if item["category"] == category]
    return {"items": deepcopy(items), "total": len(items)}


@app.get("/api/donations")
def get_donations():
    return {"items": deepcopy(data.DONATIONS), "total": len(data.DONATIONS)}


@app.post("/api/donations", status_code=201)
def create_donation(payload: DonationCreate):
    submitted = payload.model_dump()
    is_strip_pack = payload.form in {"Tablet", "Capsule"}
    if is_strip_pack:
        # The donation form accepts a count of individual tablets/capsules.
        # Store inventory in strips while retaining the submitted unit count.
        submitted_count = submitted["quantity"]
        pack_size = 10
        inventory_quantity = submitted_count / pack_size
        submitted["quantity"] = inventory_quantity
        submitted["unit"] = "strips"
        submitted["tabletCount"] = submitted_count
        submitted["packSize"] = pack_size
    else:
        submitted["unit"] = "units"
    donation = {
        "id": next_id(data.DONATIONS, "DON"),
        **submitted,
        "status": "Pending review",
    }
    data.DONATIONS.insert(0, donation)
    return {"message": "Demo donation submitted for review", "donation": deepcopy(donation)}


@app.patch("/api/donations/{donation_id}/review")
def review_donation(donation_id: str, payload: ReviewAction):
    donation = next((item for item in data.DONATIONS if item["id"] == donation_id), None)
    if donation is None:
        raise HTTPException(status_code=404, detail="Donation not found.")
    if donation["status"] != "Pending review":
        raise HTTPException(status_code=409, detail="This donation has already been reviewed.")

    donation["status"] = payload.status
    if payload.status == "Approved":
        medicine = {
            "id": next_id(data.MEDICINES, "MED"),
            "name": donation["medicine"],
            "strength": donation["strength"],
            "category": donation["category"],
            "form": donation["form"],
            "quantity": donation["quantity"],
            "unit": donation["unit"],
            **({"tabletCount": donation["tabletCount"], "packSize": donation["packSize"]} if "tabletCount" in donation else {}),
            "expiry": donation["expiry"],
            "status": "Approved",
            "sourceDonationId": donation_id,
        }
        data.MEDICINES.insert(0, medicine)
        donation["medicineId"] = medicine["id"]

    return {
        "message": f"Donation marked {payload.status.lower()} in the prototype.",
        "donation": deepcopy(donation),
    }


@app.get("/api/requests")
def get_requests():
    return {"items": deepcopy(data.REQUESTS), "total": len(data.REQUESTS)}


@app.post("/api/requests", status_code=201)
def create_request(payload: RequestCreate):
    medicine = next(
        (item for item in data.MEDICINES if item["id"] == payload.medicineId),
        None,
    )
    if medicine is None:
        raise HTTPException(status_code=404, detail="The selected demo listing is no longer available.")
    if payload.quantity > medicine["quantity"]:
        raise HTTPException(
            status_code=400,
            detail=f"Requested quantity exceeds the displayed demo quantity ({medicine['quantity']} {medicine['unit']}).",
        )

    request = {
        "id": next_id(data.REQUESTS, "REQ"),
        **payload.model_dump(),
        "medicine": medicine["name"],
        "unit": medicine.get("unit", "units"),
        "status": "Submitted",
    }
    data.REQUESTS.insert(0, request)
    return {"message": "Demo request submitted.", "request": deepcopy(request)}


@app.post("/api/demo/reset")
def reset_demo():
    """Reset all in-memory records to the original presentation sample data."""
    data.reset_data()
    return {
        "message": "Demo data has been reset to the original sample state.",
        "state": app_state(),
    }


frontend_dist = Path(__file__).resolve().parent / "frontend" / "dist"

if frontend_dist.is_dir():
    app.mount("/", StaticFiles(directory=frontend_dist, html=True), name="frontend")
else:
    @app.get("/")
    def root():
        return {
            "message": "MedShare Prototype API is running.",
            "docs": "/docs",
            "health": "/api/health",
        }
