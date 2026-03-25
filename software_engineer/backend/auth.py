from fastapi import Depends, HTTPException, status 
from sqlalchemy.orm import Session 

import models
from database import SessionLocal 


def get_db(): 
    db = SessionLocal()
    try: 
        yield db 
    finally: 
        db.close()

    
def get_current_user(db: Session = Depends(get_db)): 
    user = db.query(models.User).first()

    if not user: 
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, 
            detail="Not authonticated",
        )
    
    return user