# Day 1

## Task Completed

- Created Folder Structure For Frontend and Backend
- Created Models for Ticket and User
- Created Database

## Learning

- Basic Understanding of 
    
    1. Pydantic
    2. SQLModel
    3. Alembic



# Day 2

- Update Models for Ticket
- Understood How to implement Alembic Migration
- Implemented Alembic Migration
- Created Tables in DB through Alembic Migration




# Day 3

- Updated Model
- Created Schema for Request And Respone (Create)
- Created Repository (Ticket Creation)
- Started to Implement Service For Note Creation. Need to continue from here.


# Day 4

- Implememted End-to-End Register Endpoint that includes -
    - Schema Validation
    - Repository
    - Password Hashing
    - Update Alembic Migration
    - Test using Postman Tool


# Dat 5

- Implemented 2 API end Points -

    1. `Post auth/login` - For user Login with

        - JWT authentication
        - Cookie-Based Access Token Storage
        - Tested Using Postman
    
    2. `Get auth/me` - For getting current user details based on cookie stored
        - Tested With Postman 

- Pending - 

    1. Managing Token Life
    
    2. Clear Expired Token

    3. Revoke the Token



 # Day 6

- Created function to generate sequence of `ticket_code`

- Implemented 1 API for Creating Ticket `POST /api/v1/tickets`

- Started Implementation of `GET /api/v1/tickets`



# Day 7 

- Implemented `GET /api/v1/tickets` API Endpoint End-to-End with features such as -

    - Partial Search using `alike` (Optional)

    - Fiter the ticket by Status code such as `OPEN`, `IN_PROGRESS`, `CLOSED` (Optional)

    - Get all Tickets as `TicketsList` and git count of `total` Tickets in List.

- Started `PATCH /api/v1/tickets/{ticket_id}/status` API Endpoint 



# Day 8

- Implemented `PATCH /api/v1/tickets/{ticket_id}/status` API Endpoint handles -

    - Updating status

    - Prevent to update directly from `CLOSED` to `OPEN` and get's message saying first move to `IN_PROGRESS`

    - Verfy user (Protected) (Using Depedency)

    - Handling wrong `ticket_id`

- Started with understanding frontend Requirements and design plan

    - Understand functionality, constraints, layers 

    - Understanding Requirements for network layer