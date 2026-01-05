import gspread
import time
from typing import List, Dict, Any
from gspread.exceptions import APIError, GSpreadException
from backend.core.config import settings

class SheetService:
    def __init__(self):
        try:
            self.gc = gspread.service_account(filename=settings.GOOGLE_CREDENTIALS_PATH)
            self.sheet_id = settings.SHEET_ID
            self.sheet_name = settings.SHEET_NAME
        except Exception as e:
            raise RuntimeError(f"Failed to initialize Google Sheets service: {e}")

    def fetch_live_sheet_rows(self) -> List[Dict[str, Any]]:
        """
        Fetches all records from the configured Google Sheet.
        Retries on transient errors.
        """
        max_retries = 3
        for attempt in range(max_retries):
            try:
                sh = self.gc.open_by_key(self.sheet_id)
                worksheet = sh.worksheet(self.sheet_name)
                return worksheet.get_all_records()
            except APIError as e:
                if attempt == max_retries - 1:
                    print(f"API Error fetching sheet data: {e}")
                    raise e
                time.sleep(2 ** attempt)  # Exponential backoff
            except GSpreadException as e:
                print(f"GSpread Error: {e}")
                raise e
            except Exception as e:
                print(f"Unexpected error fetching sheet data: {e}")
                raise e
