This Product Requirements Document (PRD) outlines the development of a custom **eBay Management Dashboard**. Based on your interest in the `hendt/ebay-api` library, this stack is optimized for **Node.js/TypeScript**, which offers the most "out of the box" functionality for bulk operations.

---

# PRD: eBay Nexus (Custom Management Tool)

## 1. Executive Summary

The goal is to build a centralized, web-based UI that allows an eBay seller to bypass the standard eBay Seller Hub for specific high-volume tasks: **bulk listing creation** via the Feed API and **automated order fulfillment** via the Fulfillment API.

---

## 2. The Tech Stack

To maximize the power of the `hendt/ebay-api` library, we will use a modern JavaScript-centric stack.

| Layer | Technology | Reason |
| --- | --- | --- |
| **Frontend** | **Next.js (React)** | Provides a fast, SEO-friendly UI and built-in API routes. |
| **Styling** | **Tailwind CSS + Shadcn/UI** | For a professional, clean "SaaS-style" dashboard quickly. |
| **Backend** | **Node.js (Runtime)** | Required to run the `hendt/ebay-api` library. |
| **Database** | **PostgreSQL (via Prisma)** | To store your OAuth tokens, local inventory cache, and sync logs. |
| **eBay SDK** | **`hendt/ebay-api`** | Handles all REST and Traditional API calls. |
| **Queue/Worker** | **BullMQ / Redis** | **Crucial** for bulk uploads; ensures the app doesn't crash during 1,000+ listing syncs. |

---

## 3. Functional Requirements

### 3.1 OAuth Authentication Flow (The "Handshake")

The system must handle the eBay OAuth2 Authorization Code Grant flow.

* **Initial Setup:** A "Settings" page where you input your eBay `ClientID` and `ClientSecret`.
* **Authorization:** A "Connect eBay" button that redirects to the eBay login.
* **Token Persistence:** Upon redirect, the app must capture the `code`, exchange it for an `access_token` and `refresh_token`, and encrypt/store them in the database.
* **Auto-Refresh:** The backend must check token expiry before every API call and refresh it silently using the SDK.

### 3.2 Bulk Inventory & Listing Module

* **File Uploader:** Drag-and-drop CSV or Excel files containing item specifics (Title, Price, SKU, Photos).
* **Feed API Integration:** The tool maps your CSV columns to eBay’s `createTask` (Feed API) requirements.
* **Status Tracker:** A progress bar showing the status of the bulk upload (Queued → Processing → Completed).

### 3.3 Order & Fulfillment Module

* **Order Sync:** A table view showing "Awaiting Shipment" orders fetched via `Fulfillment API`.
* **Bulk Tracking Upload:** Ability to select multiple orders and paste tracking numbers or upload a carrier file.
* **Label Printing:** Integration with APIs like ShipStation or EasyPost (Optional future phase).

---

## 4. User Interface (UI) Map

1. **Dashboard:** High-level stats (Total sales, active listings, pending orders).
2. **Inventory Manager:** List view of all live eBay items with "Quick Edit" for price/quantity.
3. **Bulk Upload Center:** The "Command Center" for sending large files to eBay.
4. **Order Fulfillment:** A dedicated screen to process daily sales and upload tracking.
5. **Settings:** API key management and OAuth connection status.

---

## 5. Implementation Plan (Phase 1)

### Step 1: Secure Authentication

Before building the UI, you must establish the OAuth bridge.

> **Requirement:** Use the `hendt/ebay-api` `ebay.auth.getAuthorizationUrl()` method to generate your login link.

### Step 2: Local Database Sync

Don't rely on eBay's API for every page load (it's slow).

* Fetch your active listings and store them in your **PostgreSQL** database.
* Update your local DB every 1 hour via a Cron job.

### Step 3: Bulk Listing Logic

1. Upload a CSV to your Next.js API route.
2. The API route formats the data into the JSON format eBay expects.
3. Use `ebay.sell.feed.createTask` to send the data.
4. Poll the `task_id` until eBay returns "COMPLETED."

---

## 6. Security Considerations

* **Token Encryption:** Never store eBay tokens in plain text. Use AES-256 encryption.
* **Rate Limiting:** eBay has strict API call limits. Your tool must include "throttling" logic to avoid being banned.
* **Environment Variables:** Store your `ClientSecret` in a `.env` file, never hardcoded in the UI.

---

**Would you like me to generate a starter C# or Node.js code snippet for the OAuth "Token Exchange" part of this PRD?**