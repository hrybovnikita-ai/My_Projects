from fastapi import FastAPI 
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI() 


app.middleware(
    CORSMiddleware
)


@app.get("/") 
def home(): 
    return {"message": "Welcome"}

