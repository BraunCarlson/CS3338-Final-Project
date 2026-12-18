
# Crane / Plush Inventory System (CPIS)
## High-Level Workflow Diagram

This diagram illustrates the planned architecture and data flow of the Crane / Plush Inventory System (CPIS). It shows how employees interact with the application, how requests are processed, and where inventory information is stored.

```mermaid
flowchart TD
    A[Employee / Authorized User] --> B[Web Browser]
    B --> C[React Frontend]
    
    C --> D[Node.js / Express Backend API]
    
    D --> E{Validate Request}
    
    E -->|Valid| F[Inventory Management Logic]
    E -->|Invalid| G[Return Error Message]
    
    F --> H[(PostgreSQL Database)]
    
    H --> I[Inventory Records]
    H --> J[Plush Prize Information]
    H --> K[Crane Machine Information]
    
    I --> L[Backend Response]
    J --> L
    K --> L
    
    L --> C
    C --> M[Display Updated Information]
    
    G --> C
    
    M --> A
```

## System Components

1. **Employee / Authorized User:** The person accessing and managing inventory information.
2. **Web Browser:** Provides access to the CPIS application.
3. **React Frontend:** Displays the user interface and allows employees to interact with the system.
4. **Node.js / Express Backend:** Processes requests and manages communication between the frontend and database.
5. **Request Validation:** Checks incoming requests before processing.
6. **Inventory Management Logic:** Handles inventory operations and business rules.
7. **PostgreSQL Database:** Stores inventory records, plush prize information, and crane machine information.

## Data Access and Security

- Users access the application through the frontend.
- The backend handles database communication.
- Users do not connect directly to the database.
- Database access is restricted to the backend service.
- Input validation helps prevent invalid data from entering the system.
- Authorized access should be enforced before allowing inventory modifications.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js |
| API Framework | Express.js |
| Database | PostgreSQL |
| Containerization | Docker |
| Version Control | GitHub |
