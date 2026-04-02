from __future__ import annotations

from datetime import datetime
from io import BytesIO
import json
from pathlib import Path

import pandas as pd
from fastapi import APIRouter, File, HTTPException, Query, UploadFile
from fastapi.responses import FileResponse, JSONResponse, StreamingResponse

from app.models.schemas import DashboardResponse, TemplatePayload
from app.services.pipeline import run_pipeline
from app.services.storage import append_audit, load_templates, read_audit, save_template, save_upload

router = APIRouter()


@router.post("/upload", response_model=DashboardResponse)
async def upload_file(file: UploadFile = File(...), sheet: str | None = Query(default=None)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="Missing filename")
    if Path(file.filename).suffix.lower() not in {".xlsx", ".xls", ".csv"}:
        raise HTTPException(status_code=400, detail="Unsupported file type")

    content = await file.read()
    dataset_id, path = save_upload(file.filename, content)
    append_audit({"timestamp": datetime.utcnow().isoformat(), "event": "file_uploaded", "dataset_id": dataset_id, "filename": file.filename})
    return run_pipeline(dataset_id, path, sheet_name=sheet)


@router.post("/templates")
def save_dashboard_template(payload: TemplatePayload):
    data = payload.model_dump()
    data["saved_at"] = datetime.utcnow().isoformat()
    save_template(data)
    append_audit({"timestamp": datetime.utcnow().isoformat(), "event": "template_saved", "template": payload.name})
    return {"status": "saved"}


@router.get("/templates")
def list_templates():
    return {"templates": load_templates()}


@router.get("/audit")
def audit_log(limit: int = 100):
    return {"events": read_audit(limit=limit)}


@router.post("/export/csv")
async def export_csv(file: UploadFile = File(...)):
    df = pd.read_csv(file.file)
    stream = BytesIO()
    df.to_csv(stream, index=False)
    stream.seek(0)
    return StreamingResponse(stream, media_type="text/csv", headers={"Content-Disposition": "attachment; filename=filtered_export.csv"})


@router.post("/export/xlsx")
async def export_xlsx(file: UploadFile = File(...)):
    df = pd.read_csv(file.file)
    stream = BytesIO()
    with pd.ExcelWriter(stream, engine="xlsxwriter") as writer:
        df.to_excel(writer, index=False, sheet_name="export")
    stream.seek(0)
    return StreamingResponse(
        stream,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": "attachment; filename=filtered_export.xlsx"},
    )


@router.get("/export/audit")
def export_audit_log():
    events = read_audit(limit=1000)
    stream = BytesIO(json.dumps(events, indent=2).encode("utf-8"))
    return StreamingResponse(stream, media_type="application/json", headers={"Content-Disposition": "attachment; filename=audit_log.json"})
