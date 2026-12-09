import os, sqlite3
from datetime import datetime, timezone
from pathlib import Path
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, EmailStr

DB_PATH=os.getenv("NLS_DATABASE_PATH","./nls_enquiries.sqlite3")
app=FastAPI(title="NQOBILE LUSITO SERVICES API",version="0.1.0")

def connect():
    db=sqlite3.connect(DB_PATH)
    db.row_factory=sqlite3.Row
    return db

def init_db():
    Path(DB_PATH).parent.mkdir(parents=True,exist_ok=True)
    with connect() as db:
        db.execute("""CREATE TABLE IF NOT EXISTS enquiries(
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          reference TEXT NOT NULL UNIQUE,
          enquiry_type TEXT NOT NULL,
          customer_name TEXT NOT NULL,
          company TEXT,
          email TEXT,
          phone TEXT NOT NULL,
          details TEXT NOT NULL,
          created_at TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'new'
        )""")
init_db()

class EnquiryIn(BaseModel):
    enquiry_type:str=Field(pattern="^(quotation|laundry|corporate|procurement|general)$")
    customer_name:str=Field(min_length=2,max_length=160)
    company:str|None=Field(default=None,max_length=180)
    email:EmailStr|None=None
    phone:str=Field(min_length=7,max_length=40)
    details:str=Field(min_length=5,max_length=10000)

@app.get("/api/health")
def health():
    return {"status":"ok","service":"NQOBILE LUSITO SERVICES API"}

@app.post("/api/enquiries",status_code=201)
def create_enquiry(data:EnquiryIn):
    import secrets
    reference="NLS-"+secrets.token_hex(5).upper()
    created=datetime.now(timezone.utc).isoformat()
    with connect() as db:
        db.execute("""INSERT INTO enquiries(reference,enquiry_type,customer_name,company,email,phone,details,created_at)
          VALUES(?,?,?,?,?,?,?,?)""",(reference,data.enquiry_type,data.customer_name,data.company,str(data.email or ""),data.phone,data.details,created))
    return {"reference":reference,"status":"received","message":"Enquiry recorded. This is not an order or booking confirmation."}

# Production TODO: add verified administrator authentication, role-based access,
# rate limiting, audit logs, managed PostgreSQL, secure uploads and automated backups.
# Do not expose an admin listing endpoint until authentication is implemented.
