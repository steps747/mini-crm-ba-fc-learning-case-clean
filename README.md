# Mini CRM BA/FC Learning Case

AI-assisted Mini CRM prototype and Business Analyst / Functional Consultant case study.

This project demonstrates how a simple business idea can be transformed into structured requirements, user stories, a data model, wireframes, an interactive frontend prototype, and a production-readiness analysis.

The goal of this project is not to build a production-ready CRM system. The goal is to demonstrate business analysis thinking, functional consulting logic, and the practical use of AI-assisted development for rapid prototyping.

---

## Project Type

Learning project / portfolio case study.

This repository includes:

- Product Requirements Document structure
- User stories and acceptance criteria
- CRM data model
- Text-based wireframes
- Interactive React prototype
- GitHub Copilot prompt pack
- Production-readiness checklist
- Microsoft stack mapping

---

## Business Context

A small sales team needs a lightweight CRM prototype to track:

- Leads
- Accounts
- Contacts
- Opportunities
- Sales pipeline
- Basic dashboard metrics

The prototype is designed to support early discovery, stakeholder discussion, and validation of a CRM concept before investing in a full production implementation.

---

## Target Users

The main user roles are:

- Sales Representative
- Sales Manager
- CRM Administrator
- Business Stakeholder

Each role has different needs:

- Sales Representatives need to create and qualify leads.
- Sales Managers need visibility into opportunity pipeline and sales risk.
- CRM Administrators need consistent reference data and governance.
- Business Stakeholders need a clear view of the prototype scope and limitations.

---

## Main Features

The interactive prototype includes:

- Overview section with product requirements summary
- User stories with acceptance criteria
- CRM data model description
- Text-based wireframes
- Mini CRM prototype with sample data
- Lead search and filtering
- Opportunity stage filtering
- Pipeline metrics
- Account and contact overview
- Copilot prompt pack
- Production-readiness checklist

---
---

## Screenshots

### Overview

![Overview](screenshots/Overview.jpg)

### User Stories

![User stories](screenshots/User%20stories.jpg)

### Data Model

![Data model](screenshots/Data%20model.jpg)

![Data model details](screenshots/Data%20model1.jpg)

### Prototype

![Prototype](screenshots/Prototype.jpg)

![Prototype details 1](screenshots/Prototype1.jpg)

![Prototype details 2](screenshots/Prototype2.jpg)

### Production Risks

![Production risks](screenshots/Production%20risks.jpg)
## CRM Entities

The prototype uses the following CRM entities:

| Entity | Purpose |
|---|---|
| Lead | Stores potential customer interest before qualification |
| Account | Stores company or organization data |
| Contact | Stores people related to customer accounts |
| Opportunity | Stores potential sales deals and pipeline value |
| Activity | Represents sales interactions such as calls, meetings, and emails |

---

## User Stories

Example user story:

```text
As a Sales Representative,
I want to create and qualify leads,
so that potential customers are tracked from the first contact.
```

Example acceptance criteria:

```text
A lead cannot be created without name, company, email, source, status, owner, and created date.
A lead can have one of the following statuses: New, Contacted, Qualified, Disqualified.
A qualified lead can be converted into an account, contact, and opportunity.
```

---

## Microsoft Stack Mapping

This learning case can be mapped to the Microsoft business applications ecosystem:

| Prototype Concept | Microsoft Stack Equivalent |
|---|---|
| Leads, Accounts, Contacts, Opportunities | Dynamics 365 Sales |
| Data model | Microsoft Dataverse |
| Forms, views, dashboards | Model-driven Power Apps |
| Notifications and approvals | Power Automate |
| Reporting and analytics | Power BI |
| Roles and access control | Dataverse security roles |

---

## Technology Stack

This prototype uses:

- React
- TypeScript
- Vite
- Tailwind CSS via CDN
- Static sample data

No backend, database, authentication, or paid cloud services are used in this version.

---

## How to Run Locally

To run this project locally, install Node.js and run:

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

---

## Important Limitations

This is a learning prototype, not a production system.

The current version does not include:

- Authentication
- Role-based access control
- Backend API
- Database persistence
- Server-side validation
- Audit history
- Real CRM integrations
- Automated tests
- Monitoring
- Backup and recovery
- Production deployment configuration

---

## Production Readiness Checklist

Before this could become a real business application, it would require:

- Authentication and authorization
- Role-based access control
- Secure backend API
- Real database
- Server-side validation
- Audit history for critical changes
- Error handling
- Unit and integration tests
- User acceptance testing
- Data privacy review
- Monitoring and logging
- Backup and recovery strategy

---

## What This Project Demonstrates

This project demonstrates:

- Ability to structure business requirements
- Understanding of CRM concepts
- Ability to define user stories and acceptance criteria
- Basic data modeling thinking
- Ability to create a simple interactive prototype
- Understanding of prototype vs production system
- Awareness of Microsoft Dynamics 365 and Power Platform concepts
- Practical use of AI-assisted development for learning and prototyping

---

## Portfolio Positioning

This project should be understood as:

```text
Mini CRM learning prototype and BA / Functional Consultant case study.
```

It should not be described as:

```text
Production-ready CRM system.
```

The value of this project is in the structured analysis, requirements thinking, prototype logic, and production-readiness awareness.

---

## Status

Current status: learning prototype completed.

Next possible improvements:

- Add screenshots
- Add live demo
- Add separate documentation files
- Add more detailed CRM business rules
- Add role and permission model
- Add duplicate detection rules
- Add activity tracking
- Add basic tests
