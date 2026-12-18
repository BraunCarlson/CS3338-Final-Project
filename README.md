
# Crane / Plush Inventory System (CPIS)

## 1. Project Overview

The Crane / Plush Inventory System (CPIS) is a proposed inventory management application designed to help businesses organize, monitor, and manage plush prizes, crane machines, and inventory storage.

The system aims to provide a centralized platform for tracking inventory quantities, managing crane machines, organizing prize information, and maintaining accurate inventory records.

This project is being developed as part of CS3338 Software Engineering.

## 2. Project Goals and Objectives

The primary goals of CPIS are:

- Maintain accurate records of plush prize inventory.
- Track inventory quantities and availability.
- Manage information about individual crane machines.
- Organize plush prizes and their associated information.
- Reduce manual inventory tracking and recordkeeping.
- Provide an organized and accessible inventory management interface.
- Improve the efficiency and accuracy of inventory operations.

## 3. Target Users

The intended users of CPIS include:

- **Business Owners:** Monitor overall inventory and machine information.
- **Employees:** Update inventory quantities and manage prize records.
- **Inventory Managers:** Organize inventory and maintain accurate records.


## 4. Technology Stack

The proposed CPIS technology stack establishes the initial development environment and system architecture.

| Component | Technology |
|---|---|
| Frontend Framework | React 18 |
| Frontend Language | JavaScript |
| Frontend Development Tool | Vite 5 |
| Backend Runtime | Node.js 20 |
| Backend Framework | Express.js 4 |
| Database | PostgreSQL 16 |
| Database Connectivity | pg |
| Containerization | Docker |
| Container Orchestration | Docker Compose |
| Version Control | Git / GitHub |
| Project Management | Jira |
| Documentation | LaTeX |
| Testing Documentation | TestRail |

These technologies define the planned framework for the CPIS application. Additional dependencies may be introduced in future snapshots if required.


## 5. Project Objectives by Snapshot

### Snapshot 1 - Initial Planning and Foundation

Establish the foundation of the project through planning, architecture design, documentation, task delegation, and technology selection.

Planned deliverables include:
- Initial project requirements.
- Software Design Document (SDD).
- Software Requirements Specification (SRS).
- Initial Design Specification.
- Initial workflow diagram.
- Docker Compose configuration.
- Initial Jira sprint and task assignments.
- Project repository structure.

### Snapshot 2 - First Checkpoint

Expand the project with an additional major feature.

Planned deliverables include:
- Implementation planning for the new feature.
- Updated SDD and SRS.
- Updated Design Specification and User Manual.
- Updated workflow diagram.
- TestRail test cases and test run documentation.
- Updated Jira tasks and sprint objectives.
- Additional dependencies if required.

### Snapshot 3 - Second Checkpoint

Introduce another major feature and expand the system's planned functionality.

Planned deliverables include:
- New feature objectives and tasks.
- Updated project documentation.
- Updated workflow and design specifications.
- TestRail test cases and reports.
- Updated dependencies and libraries.
- Updated Jira sprint assignments.

### Snapshot 4 - Final Submission

Finalize the project documentation and reflect on the completed objectives.

Planned deliverables include:
- Final documentation revisions.
- Final TestRail report.
- Final snapshot reflection.
- Future work and possible improvements.
- Updated design specifications and workflow.
- Final project presentation.

## 6. System Architecture

CPIS is planned around three primary components:

1. **Frontend:** React.js provides the user interface through which employees interact with the inventory system.
2. **Backend:** Node.js and Express.js process application requests and manage communication between the frontend and database.
3. **Database:** PostgreSQL stores inventory records, plush prize information, and crane machine information.

Docker Compose is used to define the planned frontend, backend, and database services.

## 7. Repository Structure

```text
CS3338-Final-Project/
│
├── frontend/
├── backend/
├── database/
├── docs/
│   ├── Snapshot-Objectives/
│   ├── SDD.tex
│   ├── SRS.tex
│   ├── Design-Spec.tex
│   └── Workflow-Diagram.md
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

## 8. Installation and Access

### Current Project Status

CPIS is currently in its initial planning and architecture stage. The repository contains project documentation and the planned development structure. The application is not yet ready for normal end-user operation.

### Planned Development Environment

The planned development environment requires:

- Node.js 20 or later.
- npm.
- Docker Desktop or Docker Engine.
- Git.
- A code editor such as Visual Studio Code.

### Planned Setup

Once the frontend and backend applications have been implemented:

1. Clone the repository:

   `git clone https://github.com/BraunCarlson/CS3338-Final-Project.git`

2. Navigate into the project directory:

   `cd CS3338-Final-Project`

3. Start the configured services:

   `docker compose up --build`

4. Access the frontend through:

   `http://localhost:3000`

5. The backend API will be available through:

   `http://localhost:5000`

These access instructions will be finalized as application development progresses.

## 9. Project Management

Project tasks, assignments, sprint planning, and progress tracking are managed through Jira.

**Jira Project Board:**

https://cs-3338-group-2.atlassian.net/jira/software/projects/CPIS/summary

The project uses sprint-based task management to organize development work and monitor progress across the four snapshots.

## 10. Project Documentation

Additional project documentation is maintained in the `docs/` directory.

| Document | Description |
|---|---|
| SDD.tex | Software Design Document |
| SRS.tex | Software Requirements Specification |
| Design-Spec.tex | Detailed system design specification |
| Workflow-Diagram.md | High-level system workflow |
| Snapshot-Objectives/ | Objectives and reflections for each snapshot |

## 11. Future Work

Potential future improvements include:

- User authentication and role-based access.
- Inventory reporting and analytics.
- Inventory alerts for low-stock prizes.
- Enhanced crane machine management.
- Inventory history and transaction tracking.
- Improved reporting and dashboard functionality.

These features will be evaluated as the project progresses.

## 12. Course Information

**Course:** CS3338 - Software Engineering

**Project:** Crane / Plush Inventory System (CPIS)

**Repository:**  
https://github.com/BraunCarlson/CS3338-Final-Project
