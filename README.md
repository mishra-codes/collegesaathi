# Collegesaathi

Collegesaathi is a web application designed to help manage student records efficiently through a backend API and database system.

## Tech Stack

Flask • MySQL • HTML • Postman • AWS

## Features

- Add new student records
- View student information
- Update student details
- Delete student entries
- RESTful API architecture

## Project Structure

backend – Flask API  
frontend – Web interface  
database – MySQL schema

## API Testing

All APIs were tested using Postman to verify request handling and response data.

## Deployment — 3-tier AWS architecture

Deployed from scratch on AWS as a 3-tier application:

- **Custom VPC** — public and private subnets, with security groups and
  IAM roles controlling access between tiers
- **EC2** — Flask REST API running on an EC2 instance
- **RDS MySQL** — managed MySQL database, in a private subnet
- **Nginx** — reverse proxy in front of the Flask API
- **DuckDNS** — custom subdomain pointing at the deployment

Flow: client → Nginx (EC2, public subnet) → Flask API (EC2) → RDS MySQL (private subnet).

## Future Improvements

- Authentication system
- Dashboard UI
- Analytics for student data
