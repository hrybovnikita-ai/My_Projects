from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import models, schemas, crud, auth
from database import Base, engine, get_db

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Booking System API")


@app.get("/")
def root():
    return {"message": "Backend is running!"}


@app.post("/register", response_model=schemas.UserOut)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_email(db, user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    return crud.create_user(db, user)


@app.post("/login")
def login(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_email(db, user.email)
    if not db_user or not auth.verify_password(user.password, db_user.password_hash):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    token = auth.create_access_token({"id": db_user.id})
    return {"access_token": token, "token_type": "bearer"}


@app.post("/resources", response_model=schemas.ResourceOut)
def create_resource(
    resource: schemas.ResourceCreate,
    current_user=Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    return crud.create_resource(db, resource)


@app.get("/resources", response_model=list[schemas.ResourceOut])
def read_resources(db: Session = Depends(get_db)):
    return crud.get_resources(db)


@app.post("/bookings", response_model=schemas.BookingOut)
def create_booking(
    booking: schemas.BookingCreate,
    current_user=Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    return crud.create_booking(db, booking, current_user.id)


@app.get("/bookings", response_model=list[schemas.BookingOut])
def read_bookings(
    current_user=Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    return crud.get_bookings(db, current_user.id)
