from fastapi import FastAPI
from pydantic import BaseModel, Field, EmailStr

app = FastAPI()


class UserCreate(BaseModel): 
    name: str = Field(..., min_length=2, max_length=50) 
    email: EmailStr 
    password: str = Field(..., min_length=8)


class UserOut(BaseModel):
    name: str
    email: EmailStr

@app.post("/register", response_model=UserOut)
def register(user: UserCreate):
    return user




@app.get("/") 
def home():
    return {"message": "Welcome user!"}


@app.get("/about")
def about(): 
    return {
        "project": "Full-Stack", 
        "author": "John Wick"
    }


@app.get("/users/{user_id}")
def get_user(user_id: int): 
    return {
        "user_id": user_id
    }


@app.get("/search")
def search(name: str, age: int): 
    return {
        "name": name, 
        "age": age
    }
