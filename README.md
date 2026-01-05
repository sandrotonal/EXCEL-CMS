# SheetSync CMS

Universal Data Engine using Google Sheets as a live database.

## Architecture

*   **Backend:** Python (FastAPI) + `gspread`
*   **Frontend:** Next.js + Tailwind CSS (Neo-Brutalism)
*   **Database:** Google Sheets

## Backend Setup

1.  **Dependencies:**
    ```bash
    pip install -r backend/requirements.txt
    ```

2.  **Configuration:**
    *   Create a `.env` file in the root or set environment variables:
        ```bash
        SHEET_ID=your_google_sheet_id
        # Optional:
        # GOOGLE_CREDENTIALS_PATH=credentials.json (default)
        # SHEET_NAME=Main_Data (default)
        ```

3.  **Google Cloud Credentials:**
    *   **I cannot access your Google Account directly.** You must generate the credentials manually.
    *   Go to [Google Cloud Console](https://console.cloud.google.com/).
    *   Create a new project.
    *   **Enable APIs:** Search for and enable "Google Sheets API" and "Google Drive API".
    *   **Create Service Account:**
        *   IAM & Admin > Service Accounts > Create Service Account.
        *   Name it (e.g., `sheets-cms`).
        *   Skip roles (optional for this specific usage, but "Editor" is safe).
        *   Click the created email > Keys > Add Key > Create new key > JSON.
        *   Save the file as `credentials.json` in the project root.
    *   **Share Sheet:** Open your Google Sheet ("Main_Data") and share it with the `client_email` found inside `credentials.json` (Editor access).

4.  **Run:**
    ```bash
    uvicorn backend.main:app --reload
    ```
    API available at `http://127.0.0.1:8000/api/v1/content`.

## Frontend Integration

*   **Types:** `frontend/types/index.ts`
*   **Component:** `frontend/components/DynamicGrid.tsx`

Use the component in your Next.js page:

```tsx
import DynamicGrid from '@/components/DynamicGrid';
import { ProductModel } from '@/types';

// Fetch data from backend API
// Pass data to <DynamicGrid items={data} />
```

## Creator

Designed by gucluyumhe - Ağrı/Doğubeyazıt
