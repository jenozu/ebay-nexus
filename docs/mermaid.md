This is a mermaid diagram representing the User Interface (UI) flow and structure for the eBay Nexus tool described in the previous PRD and MVP steps.

It uses a **Flowchart** style to show how a user navigates through the application and what actions are available on each major screen.

```mermaid
graph TD
    %% Setup styles for different node types
    classDef external fill:#f9f,stroke:#333,stroke-width:2px,color:black;
    classDef process fill:#e1f5fe,stroke:#0288d1,color:black;
    classDef page fill:#fff,stroke:#333,stroke-width:2px,color:black;
    classDef action fill:#ffe0b2,stroke:#f57c00,color:black;
    classDef database fill:#e8f5e9,stroke:#388e3c,stroke-dasharray: 5 5,color:black;

    Start([User Visits App]) --> AuthCheck{Has Valid Token?}

    %% ==================== AUTHENTICATION FLOW ====================
    subgraph AuthFlow [Authentication Layer]
        AuthCheck -- No --> LoginPage[Login / Landing Page]:::page
        LoginPage --> ConnectBtn{{Click 'Connect eBay'}}:::action
        ConnectBtn -. Redirects .-> eBaySite(eBay External Login):::external
        eBaySite -. Callback .-> API_AuthProc(API Route: Exchange Code & Save Token):::process
        API_AuthProc -. Store Token .-> DB[(Database / Session)]:::database
    end

    %% ==================== MAIN APPLICATION ====================
    AuthCheck -- Yes --> MainLayout
    API_AuthProc --> MainLayout

    subgraph MainLayout [Authenticated App Shell / Navigation Sidebar]
        direction TB
        DashboardLink[Nav: Dashboard]
        OrdersLink[Nav: Orders]
        BulkLink[Nav: Bulk Center]
        SettingsLink[Nav: Settings]
    end

    %% ----- DASHBOARD PAGE -----
    MainLayout --> DashboardPage
    subgraph DashboardPage [Page: Dashboard Overview]:::page
        Widgets(Stats Widgets: Daily Sales, Active Items)
        RecentAlerts(Recent Alerts / Sync Errors)
    end

    %% ----- ORDER MANAGEMENT PAGE -----
    MainLayout --> OrdersPage
    subgraph OrdersPage [Page: Order Management]:::page
        direction TB
        OrderFilters{Filter: Status}
        OrderTable[UI: Pending Orders Table View]
        OrderFilters --> OrderTable
        
        subgraph FulfillmentAction [Action Area]
            SelectOrder{{Select Order(s)}}:::action
            AddTrackingBtn{{Add Tracking & Mark Shipped}}:::action
            TrackingModal(UI: Tracking Input Modal)
        end
        
        OrderTable --> SelectOrder --> AddTrackingBtn --> TrackingModal
        TrackingModal -.-> API_Fulfill[(API Call: Sell.Fulfillment)]:::database
    end

    %% ----- BULK LISTING PAGE -----
    MainLayout --> BulkPage
    subgraph BulkPage [Page: Bulk Upload Center]:::page
        direction TB
        
        subgraph UploadSection [New Upload]
            DropZone[UI: CSV File Drag & Drop Zone]
            ValidateBtn{{Validate & Upload}}:::action
            FileProc(Server: Parse CSV to JSON):::process
        end
        
        subgraph MonitorSection [Task Monitor]
            TaskList[UI: Recent Feed Tasks Table]
            StatusBadge{Status: PROCESSING / COMPLETED}
        end

        DropZone --> ValidateBtn --> FileProc
        FileProc -.-> API_Feed[(API Call: Sell.Feed createTask)]:::database
        API_Feed -.-> TaskList
        TaskList --> StatusBadge
    end

    %% ----- SETTINGS PAGE -----
    MainLayout --> SettingsPage
    subgraph SettingsPage [Page: Settings]:::page
        ConnStatus(eBay Connection Status: Connected as user_123)
        ReAuthBtn{{Reconnect/Refresh Token}}:::action
    end

    %% Legend for clarity
    subgraph Legend [Legend]
        L1[Application Page]:::page
        L2{{User Action/Button}}:::action
        L3(Internal Process):::process
        L4(External Site):::external
        L5[(API Call / DB)]:::database
    end

    linkStyle default stroke-width:1px,fill:none,stroke:black;

```

### Diagram Explanation

1. **Start & Auth Check:** The user arrives. The app immediately checks if they have a valid OAuth token stored locally (in a cookie or database).
2. **Authentication Layer (Top Pink/Blue Box):**
* If they aren't logged in, they see a Login page.
* Clicking "Connect eBay" redirects them **externally** to eBay's site to approve the app.
* eBay redirects them back to your app's API, which saves the secure token to your database.


3. **Main App Shell (The Navigation):** Once authenticated, the user enters the main layout. This usually consists of a persistent sidebar or top navigation bar containing links to the core modules.
4. **Core Pages (White Boxes):**
* **Dashboard:** Read-only views of high-level data.
* **Orders Page:** The MVP focus. It loads a table of orders. The user selects orders, clicks an action button, opens a modal to input tracking, and acts on the eBay Fulfillment API.
* **Bulk Upload Center:** The complex area. It has a dropzone for CSVs. The server processes the file, sends it to the eBay Feed API, and then displays a list of tasks so the user can monitor if their upload succeeded or failed.
* **Settings:** A place to check connection status and manually trigger a token refresh if necessary.