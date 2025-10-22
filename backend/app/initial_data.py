from app.database import SessionLocal, Base, engine
from app.models import Doctor


def seed_doctors():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(Doctor).count() == 0:
            doctors = [
                Doctor(name="Ramesh Kumar", specialty="Cardiologist"),
                Doctor(name="Priya Sharma", specialty="Dermatologist"),
                Doctor(name="Arjun Rao", specialty="Orthopedic"),
            ]
            db.add_all(doctors)
            db.commit()
            print("✅ Seeded doctors successfully")
        else:
            print("⚠️ Doctors already exist")
    finally:
        db.close()


if __name__ == "__main__":
    seed_doctors()
