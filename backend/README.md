# Backend API starter

FastAPI service for securely recording customer enquiries.

## Local development
```bash
python -m venv .venv
# Activate the environment, then:
pip install -r requirements.txt
uvicorn main:app --reload
```

API health: `GET /api/health`  
Create enquiry: `POST /api/enquiries`

The starter stores enquiries in SQLite for local development. For production, configure a managed PostgreSQL database and implement administrator authentication, authorization, rate limiting, audit logging, backups and monitoring before adding protected admin endpoints.

Never commit secrets. Deploy the API separately from a static GitHub Pages website.
