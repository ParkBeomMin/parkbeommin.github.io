---
title: "Implementing SSO Between Different Domains"
description: "What Single Sign-On is, the standard SAML-based SSO structure, and how I built a custom JWT token relay SSO between two different domains."
coverAlt: "SSO"
---



<p style="text-align:center;"><img src="/images/sso/1.jpeg" alt="SSO"></p>


## 🔐 What is SSO?

SSO stands for Single Sign-On (🔊 "single sign-on"), an integrated authentication technology that lets you access multiple applications or websites with a single login.

> For example, imagine a customer who enters a bar and has to show their ID again every time they order another drink. That would be very tedious.  
But at most restaurants, your identity is checked only once at the entrance, and after that you can order freely.  
In the same way, SSO verifies the user's identity once and then lets multiple services reuse that authentication information.  

## 🧩 The standard SSO structure (SAML-based)

The standard SSO design is as follows.

1. The SP (Service Provider) sends a login request to the IdP (Identity Provider)
2. After authenticating the user, the IdP passes signed authentication information (a SAML Assertion) to the SP through the SAML (Security Assertion Markup Language) protocol
3. The SP verifies the authentication information it received and handles its own login

### Example scenarios

#### Environment
> www.aaa.com (SP)  
join.aaa.com (IdP)  
www.bbb.com (SP)  

#### Scenario 1 - First login on www.aaa.com
1. Click the login button on www.aaa.com  
2. Call www.aaa.com/api/saml/login  
3. www.aaa.com/api/saml/login creates the SAMLRequest and responds so that the browser moves to join.aaa.com/api/authorize?SAMLRequest=  
4. join.aaa.com/api/authorize stores the SAMLRequest value in Redis, and if there is no cookie, moves to the join.aaa.com/login?rid= page  
5. On the join.aaa.com/login page, enter the ID and password and click the login button  
6. Call the join.aaa.com/api/login api  
7. join.aaa.com/api/login looks up the values in the DB and responds, and creates a cookie (httpOnly, used to check IdP login). It looks up the values in Redis with the rid, authenticates the AuthnRequest, then creates a SAMLResponse and calls a page that holds it as form data (returns an auto-POST HTML)  
8. The page holding the form data calls www.aaa.com/api/auth/success, which verifies the authentication information, issues a JWT token, and responds so that the page moves on  
#### Scenario 2 - Visiting www.bbb.com after logging in on www.aaa.com
1. First access to www.bbb.com  
2. There is no login cookie issued for www.bbb.com (ex. jwt)  
3. Call www.bbb.com/api/saml/login  
4. www.bbb.com/api/saml/login creates the SAMLRequest and responds so that the browser moves to join.aaa.com/api/authorize?SAMLRequest=  
5. join.aaa.com/api/authorize checks for the cookie, authenticates the AuthnRequest, then creates a SAMLResponse and calls a page that holds it as form data (returns an auto-POST HTML)  
6. The page holding the form data calls www.bbb.com/api/auth/success, which verifies the authentication information, issues a JWT token, and responds so that the page moves on  



## 🧠 The actual implementation: custom Token Relay based SSO
The standard structure above (SAML-based) is the by-the-book approach,
but the project I worked on had a constraint that the code of the existing service (domain B) had to be changed as little as possible.
What's described above is the standard and the by-the-book way, but the service I built implemented SSO with a slightly different structure.
> In other words, instead of the SAML protocol, I chose a custom SSO using a JWT-based Token Relay method.


<p style="text-align:center;"><img src="/images/sso/2.jpeg" alt="SSO"></p>

### 🏗️ Background
- Domain A (www.a.com) and domain B (www.b.com) were running with separate member DBs
- An integrated login (IdP) server was built at join.a.com
- Service B had to keep its existing logic as much as possible
- Service B gets login information from local storage
- Separating the members later also had to be considered

### Implementation design

1. Try to log in on the integrated login service  
2. On success, issue a JWT token and create a cookie for service A
3. Create an encrypted token for handling login on service B and call a page  
ex) www.b.com/connect-login?encrypted=abc  
4. The service B server decrypts the token and verifies the secret key
5. On success, issue a service B JWT and create a cookie → save it to storage
6. Finally, move to the redirectUrl

This implementation design had 2 problems.

#### ⚠️ Problems and improvements 
##### 1️⃣ Storage can't be shared between different domains
At first I tried handling the service B login inside an Iframe,
but because of the browser's SameSite policy,
cookies and storage from the other domain weren't applied.
(It worked fine in local testing, but failed in the real production environment)

👉 Fix: Instead of the Iframe approach, I changed it to redirect directly to the service B login page.

##### 2️⃣ Security risk (passing the token in the URL)

URLs are kept in browser history, logs, network records and so on,
so even if the token is encrypted, there is a risk of it being stolen.

👉 Fix: Introduced a Redis-based one-time verification (One-Time Token) structure  
- On successful login, save a one-time verification value in Redis (TTL = 10 seconds)  
- When logging in to service B, verify with that value and discard it immediately
  









