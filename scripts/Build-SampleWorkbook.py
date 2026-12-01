#!/usr/bin/env python3
"""Generate assets/sample-data/ContosoEquipmentHub-SampleData.xlsx from the 4 canonical CSVs."""
import csv
import os
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(REPO_ROOT, "assets", "sample-data")
OUT_PATH = os.path.join(DATA_DIR, "ContosoEquipmentHub-SampleData.xlsx")

HEADER_FILL = PatternFill("solid", fgColor="0F4C81")
HEADER_FONT = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
TITLE_FONT = Font(name="Calibri", size=15, bold=True, color="0F4C81")
SUBHEAD_FONT = Font(name="Calibri", size=11, bold=True, color="1F2937")
BODY_FONT = Font(name="Calibri", size=11, color="111827")
ZEBRA_FILL = PatternFill("solid", fgColor="F3F6FA")
THIN_BORDER = Border(
    left=Side(style="thin", color="D1D5DB"),
    right=Side(style="thin", color="D1D5DB"),
    top=Side(style="thin", color="D1D5DB"),
    bottom=Side(style="thin", color="D1D5DB"),
)

SHEETS = [
    (
        "1 - Asset Category",
        "asset-categories.csv",
        [
            ("category_code", "Category Code", "text"),
            ("name", "Name", "text"),
            ("description", "Description", "text"),
            ("default_inspection_days", "Default Inspection Days", "int"),
        ],
    ),
    (
        "2 - Site Location",
        "site-locations.csv",
        [
            ("site_code", "Site Code", "text"),
            ("name", "Name", "text"),
            ("city", "City", "text"),
            ("region", "Region", "text"),
            ("site_manager_email", "Site Manager Email", "text"),
        ],
    ),
    (
        "3 - Equipment Asset",
        "equipment-assets.csv",
        [
            ("asset_tag", "Asset Tag", "text"),
            ("name", "Name", "text"),
            ("category_code", "Category", "text"),
            ("site_code", "Site Location", "text"),
            ("status", "Status", "text"),
            ("condition_score", "Condition Score", "int"),
            ("purchase_cost", "Purchase Cost", "currency"),
            ("warranty_expiry", "Warranty Expiry", "text"),
        ],
    ),
    (
        "4 - Service Request",
        "service-requests.csv",
        [
            ("request_code", "Request Code", "text"),
            ("title", "Title", "text"),
            ("asset_tag", "Equipment Asset", "text"),
            ("site_code", "Site Location", "text"),
            ("priority", "Priority", "text"),
            ("request_status", "Request Status", "text"),
            ("estimated_cost", "Estimated Cost", "currency"),
            ("issue_summary", "Issue Summary", "text"),
        ],
    ),
]


def build_workbook():
    wb = Workbook()

    # Sheet 0: Instructions
    ws0 = wb.active
    ws0.title = "Instructions"
    ws0.views.sheetView[0].showGridLines = True

    instructions = [
        ("Contoso Equipment & Service Hub — Manual Import Workbook", TITLE_FONT),
        ("Use this workbook (or the 4 individual CSV files in assets/sample-data/) to import all 30 demo records manually in make.powerapps.com.", BODY_FONT),
        ("", BODY_FONT),
        ("IMPORTANT: Import the 4 tables in exact dependency order (1 -> 2 -> 3 -> 4):", SUBHEAD_FONT),
        ("  Step 1: Asset Category (5 rows)  — no parent lookups.", BODY_FONT),
        ("  Step 2: Site Location (5 rows)   — no parent lookups. Region Choice labels match automatically.", BODY_FONT),
        ("  Step 3: Equipment Asset (12 rows) — map Category lookup using Alternate Key 'Category Code' and Site Location lookup using Alternate Key 'Site Code'.", BODY_FONT),
        ("  Step 4: Service Request (8 rows)  — map Equipment Asset lookup using Alternate Key 'Asset Tag' and Site Location lookup using Alternate Key 'Site Code'.", BODY_FONT),
        ("", BODY_FONT),
        ("How to import each sheet in Maker Portal (make.powerapps.com):", SUBHEAD_FONT),
        ("  1. Open your lab environment -> Solutions -> ContosoEquipmentHub -> Tables.", BODY_FONT),
        ("  2. Open the target table (starting with Asset Category) -> click Import -> Import data from Excel (or Import data -> Text/CSV using the matching .csv file).", BODY_FONT),
        ("  3. If importing from Excel, upload this workbook and select the matching worksheet tab (or save a single sheet as CSV).", BODY_FONT),
        ("  4. Click Map columns: verify every Display Name maps cleanly, and for Lookup columns (Category, Site Location, Equipment Asset) choose the Alternate Key (Category Code / Site Code / Asset Tag) instead of Name.", BODY_FONT),
        ("  5. Click Import and wait for Success before proceeding to the next dependent table.", BODY_FONT),
        ("", BODY_FONT),
        ("Prefer automation instead of manual clicking?", SUBHEAD_FONT),
        ("  - Option 1 (Agentic — tests Dataverse plugin): Run Lab 1.3 (dv-data skill).", BODY_FONT),
        ("  - Option 2 (Fast-Track 1-command CLI): Run .\\scripts\\Seed-SampleData.ps1 -EnvironmentUrl 'https://<org>.crm.dynamics.com' -Prefix '<prefix>'", BODY_FONT),
    ]
    for row_idx, (text, font) in enumerate(instructions, start=1):
        cell = ws0.cell(row=row_idx, column=1, value=text)
        cell.font = font
        cell.alignment = Alignment(vertical="center", wrap_text=False)
    ws0.column_dimensions["A"].width = 132

    for sheet_name, csv_name, cols in SHEETS:
        ws = wb.create_sheet(title=sheet_name)
        ws.freeze_panes = "A2"

        for col_idx, (_, header, _) in enumerate(cols, start=1):
            c = ws.cell(row=1, column=col_idx, value=header)
            c.font = HEADER_FONT
            c.fill = HEADER_FILL
            c.border = THIN_BORDER
            c.alignment = Alignment(horizontal="left", vertical="center")

        csv_path = os.path.join(DATA_DIR, csv_name)
        with open(csv_path, "r", encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            for row_idx, rec in enumerate(reader, start=2):
                for col_idx, (src_key, _, kind) in enumerate(cols, start=1):
                    raw_val = rec[src_key].strip()
                    if kind == "int":
                        val = int(raw_val)
                    elif kind == "currency":
                        val = float(raw_val)
                    else:
                        val = raw_val
                    c = ws.cell(row=row_idx, column=col_idx, value=val)
                    c.font = BODY_FONT
                    c.border = THIN_BORDER
                    if row_idx % 2 == 1:
                        c.fill = ZEBRA_FILL
                    if kind == "currency":
                        c.number_format = "#,##0.00"
                    elif kind == "int":
                        c.number_format = "#,##0"

        for col_idx in range(1, len(cols) + 1):
            col_letter = get_column_letter(col_idx)
            max_len = max(len(str(ws.cell(row=r, column=col_idx).value or "")) for r in range(1, ws.max_row + 1))
            ws.column_dimensions[col_letter].width = min(max(max_len + 4, 14), 56)

    wb.save(OUT_PATH)
    print(f"Generated {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes, {len(wb.sheetnames)} sheets)")


if __name__ == "__main__":
    build_workbook()
