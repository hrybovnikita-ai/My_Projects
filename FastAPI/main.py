from fastapi import FastAPI, Query, Path
from pydantic import BaseModel, Field, EmailStr
from sqlalchemy import Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base

app = FastAPI() 
Base = declarative_base()


class Product(BaseModel): 
    name: str 
    price: float


class UserCreate(BaseModel): 
    name: str = Field(..., min_length=2, max_length=50) 
    email: EmailStr
    age: int = Field(..., gt=0, lt=120) 


@app.post("/users/{user_id}") 
def create_user(
    user_data: UserCreate,
    user_id: int = Path(..., title="ID user", ge=1),
    send_welcome_email: bool = Query(False),
):
    return {
        "message": "User is fully complete and created!", 
        "id": user_id, 
        "data": user_data, 
        "email_sent": send_welcome_email
    }


class UserDB(Base): 
    __tablename__ = "users"

    id = Column(Integer,  primary_key=True,  index=True)
    username = Column(String, primary_key=True, index=True) 
    email = Column(String, unique=True) 
    hashed_password = Column(String)


class User(BaseModel):
    name: str 
    age: int 
    city: str
    is_active: bool = True 
    description: str | None = None


@app.get("/user") 
def get_user(): 
    return {
        "name": "Alex", 
        "age": 25, 
        "city": "London", 
        "is_active": True
    }
# @app.get("/user") 
# def user(int: User): 
#   return { User }

@app.post("/products/{category_id}")
def create_product(
    product: Product,
    category_id: int = Path(..., description="ID category in URL"),
    in_stock: bool = Query(True, description="In for trade ?"),
):
    return {
        "message": f"Product {product.name} for ${product.price} add!",
        "category": category_id,
        "available": in_stock
    }

@app.get("/") 
def home(): 
    return {"message": "Hello, world!"}


@app.post("/products/")
def create_product_simple(product: User):
    return {
        "message": "Trade is fully complete!",
        "product_info": product
    }


@app.get("/about") 
def about(): 
    return {"message": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio, iste nisi. Ab possimus dignissimos, placeat adipisci at doloremque vel explicabo molestias laboriosam, repudiandae odit id. Aliquid necessitatibus sit repellendus ipsa."}



@app.post("/users")
def users(): 
    return {
        "List Users": ["John Wick", "Tom Who", "Jake"]
    }