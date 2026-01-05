from fastapi import FastAPI, HTTPException
from typing import List, Dict, Any
from backend.services.google_sheets import SheetService

app = FastAPI(title="SheetSync CMS API")

@app.get("/api/v1/content", response_model=List[Dict[str, Any]])
def get_content():
    try:
        service = SheetService()
        data = service.fetch_live_sheet_rows()
        active_content = [item for item in data if str(item.get("status", "")).lower() == "active"]
        return active_content
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
