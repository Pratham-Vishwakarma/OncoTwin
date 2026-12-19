
from sqlalchemy.orm import Session

from app.models import Patient
from app.schemas.patient import PatientCreate, PatientUpdate


def create_patient(db: Session, patient_data: PatientCreate) -> Patient:
    patient = Patient(
        patient_code=patient_data.patient_code,
        date_of_birth=patient_data.date_of_birth,
        sex_at_birth=patient_data.sex_at_birth,
    )

    db.add(patient)
    db.commit()
    db.refresh(patient)

    return patient

def update_patient(
    db: Session,
    patient_id,
    patient_data: PatientUpdate,
) -> Patient | None:
    patient = get_patient(db, patient_id)

    if patient is None:
        return None

    update_data = patient_data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(patient, field, value)

    db.commit()
    db.refresh(patient)

    return patient

def get_patient(db: Session, patient_id):
    return db.query(Patient).filter(
        Patient.id == patient_id
    ).first()


def get_patient_by_code(db: Session, patient_code: str):
    return db.query(Patient).filter(
        Patient.patient_code == patient_code
    ).first()


def get_all_patients(db: Session):
    return db.query(Patient).order_by(
        Patient.created_at.desc()
    ).all()

def delete_patient(db: Session, patient_id) -> bool:
    patient = get_patient(db, patient_id)

    if patient is None:
        return False

    db.delete(patient)
    db.commit()

    return True