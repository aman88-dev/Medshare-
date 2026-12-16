"""Seed data and reset helpers for the MedShare educational prototype.

Data is intentionally in memory. Restarting the API or calling the demo reset
endpoint restores these sample records. This is not persistent storage.
"""
from copy import deepcopy

SEED_MEDICINES = [
    {"id": "MED-101", "name": "Atorvastatin", "strength": "20 mg", "category": "Cardiovascular", "form": "Tablet", "quantity": 45, "unit": "strips", "expiry": "2027-11", "status": "Approved"},
    {"id": "MED-102", "name": "Metformin", "strength": "500 mg", "category": "Diabetes care", "form": "Tablet", "quantity": 32, "unit": "strips", "expiry": "2027-08", "status": "Approved"},
    {"id": "MED-103", "name": "Cetirizine", "strength": "10 mg", "category": "Allergy care", "form": "Tablet", "quantity": 18, "unit": "strips", "expiry": "2027-06", "status": "Approved"},
    {"id": "MED-104", "name": "Salbutamol inhaler", "strength": "100 mcg", "category": "Respiratory", "form": "Inhaler", "quantity": 8, "unit": "units", "expiry": "2027-05", "status": "Approved"},
]

SEED_DONATIONS = [
    {"id": "DON-201", "donor": "Sample donor", "email": "donor@example.com", "medicine": "Vitamin D3", "strength": "1000 IU", "category": "General medicine", "form": "Capsule", "quantity": 12, "unit": "strips", "expiry": "2027-09", "packaging": "Sealed and unopened", "notes": "Seeded example for the review workflow.", "status": "Pending review"},
    {"id": "DON-202", "donor": "Sample donor", "email": "donor@example.com", "medicine": "Loratadine", "strength": "10 mg", "category": "Allergy care", "form": "Tablet", "quantity": 10, "unit": "strips", "expiry": "2027-12", "packaging": "Original packaging", "notes": "Seeded example for the review workflow.", "status": "Pending review"},
]

SEED_REQUESTS = []

def reset_data():
    """Restore fresh copies so request-time mutations never alter seed records."""
    global MEDICINES, DONATIONS, REQUESTS
    MEDICINES = deepcopy(SEED_MEDICINES)
    DONATIONS = deepcopy(SEED_DONATIONS)
    REQUESTS = deepcopy(SEED_REQUESTS)

reset_data()
