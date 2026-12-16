---
title: "Connectrix"
slug: "connectrix"
subtitle: "Billing & Management Platform for Internet Providers in Lebanon"
summary: "A web dashboard and Flutter subscriber app that run billing, collections, accounting, loyalty and customer communication for a Lebanese internet provider."
role: "Sole Full-Stack Engineer"
type: "Web dashboard + Flutter subscriber app"
status: "Live in production since early 2026"
client: "Connectrix, internet & Wi-Fi provider, Lebanon"
website: "https://connectrixlb.com/"
stack: ["PHP", "Laravel", "Flutter", "GetX", "Dio", "MySQL", "Nginx", "Linux"]
tags: ["Full-Stack", "Mobile", "Billing"]
featured: true
order: 2
cover: "/images/case-studies/connectrix/cover.png"
testimonial:
  quote: "He didn't just build what was requested; he focused on delivering a solution that addressed our actual business needs."
  author: "Mohammad Dhainy"
  title: "Founder & Owner, Connectrix"
---

## At a glance

|  |  |
| --- | --- |
| **Client** | Connectrix, a local internet and Wi-Fi provider in Lebanon |
| **My role** | Sole full-stack engineer: requirements, design, web, mobile, API, database, deployment |
| **Product** | Web management dashboard + Flutter subscriber app |
| **Status** | Live in production since early 2026 |
| **Website** | [connectrixlb.com](https://connectrixlb.com/) |
| **Stack** | PHP, Laravel, Flutter, MySQL, Linux, Nginx |

## The problem

Local internet and Wi-Fi providers in Lebanon manage hundreds of subscribers, monthly collections and customer communication, often across scattered tools. The client needed one platform to run billing, collections, accounting and loyalty from the office, plus an app that keeps subscribers connected to their account.

## The solution

I designed and built Connectrix on my own as one integrated system. A PHP web dashboard serves the provider's team, and a Flutter app serves subscribers through a Laravel REST API. Both share one MySQL database, so a payment or update recorded on one side appears on the other.

## What I built

### Web management dashboard (PHP), for the provider's team

- Role-based access control and secure authentication
- Accounting and financial tracking
- Collection management for payments and outstanding balances
- Loyalty program management
- SMS notifications to subscribers
- Admin controls and operational monitoring

### Subscriber mobile app (Flutter + Laravel API)

- Token-based authentication through a Laravel REST API
- Real-time sync with data managed from the dashboard
- Push notifications to subscribers
- State managed with GetX, API calls through Dio

### Infrastructure

- MySQL database shared by both backends
- Linux server with Nginx, set up and deployed by me on a live domain

## Key engineering decisions

| Decision | Why |
| --- | --- |
| Two backends, one source of truth | The PHP web platform and the Laravel mobile API read and write the same database, so staff and subscribers always see consistent data |
| Different authentication for different users | Staff use session-based, role-based access on the web; subscribers use token-based authentication suited to a mobile API |
| Notifications on two channels | SMS reaches every subscriber, including those without the app; push notifications reach app users instantly |

## Results

- Delivered end to end, from requirements to production deployment.
- Live and used by the client since early 2026.
- One platform replaced scattered tools for billing, collections, accounting, loyalty and subscriber communication.

## Tech stack

| Layer | Technology |
| --- | --- |
| Web frontend | HTML, CSS, JavaScript |
| Web backend | PHP |
| Mobile backend | Laravel (REST API) |
| Mobile app | Flutter, GetX, Dio |
| Database | MySQL |
| Infrastructure | Linux, Nginx |
| Integrations | SMS gateway, push notifications |

## Client testimonial

> Working with Mohammad on Connectrix was an excellent experience. He independently handled the development of our entire web and mobile management system, turning our business requirements into a complete, integrated solution.
>
> From backend development and database management to the web dashboard, Flutter mobile app, and production deployment, he demonstrated strong technical expertise and the ability to take full ownership of a complex project.
>
> What impressed me most was his problem-solving mindset, commitment, and ability to manage the entire development process independently. He didn't just build what was requested; he focused on delivering a solution that addressed our actual business needs.
>
> I highly recommend Mohammad to anyone looking for a capable, dedicated, and reliable Software Engineer.
>
> **Mohammad Dhainy**, Founder & Owner, Connectrix
