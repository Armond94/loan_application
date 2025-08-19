# Loan Application
## Design Decisions and Architecture

## Authentication & Authorization
#### Implemented an AuthController to handle core authentication tasks: user registration, login, and role assignment (e.g., setting admin roles).
#### For authentication, I used Firebase Auth since it provides a secure authentication system with minimal overhead.

## External Integrations
#### Address Extraction: Integrated with ChatGPT AI to extract structured addresses from raw text inputs.
#### Routing & Location Data: Used OSRM, which provides a free testing API endpoint for routing and geolocation.

## Crime Data:
#### Integrated with zylalabs, which offers APIs for retrieving crime information.
#### Attempted integration with crimeometer, but they required credit card details and attempted unexpected charges after signup, so I avoided using them due to security and trust concerns.


# System Architecture & Flow
1. Auth: User logs in via Firebase, an admin role can be assigned, and a token is used for secure requests. (Currently commented out for easier testing).
2. Crime Info: Users can query the /crime-info endpoint to chat and get crime-related data.
3. Rules: User create rules that define conditions for loan processing.
4. Loans: Loan requests are submitted through /loan, where the defined rules are applied to determine the outcome.

#### install dependencies 
```yarn install```


#### Run project locally without docker
```
yarn run start:dev
```

#### Or run project with docker
```
docker build -t loan-api .    
docker run -p 3001:3001 --env-file .env loan-api
```

## Run Tests
```
yarn run test
```



# Endpoints
## Also attached postman collection
## Login
### POST: /login: for login
```
{
    "email": "xxxxx@gmail.com",
    "password": "xxxxxxxx"
}
```

### POST: /user for create user
```
{
    "email": "xxxxx@gmail.com",
    "password": "xxxxxxxx"
}
```

### POST: /users/roles for add admin role
```
{
    "uid": "xxxxxxxxxxxx",
}
```


## Chat
### POST: /crime/crime-info
```
{
    "text": "hey can you give crime info 119 E Chestnut St, Glendale, CA 91205, USA for this address ?"
}
```


## Rule
### POST: /rule for create rules
```
[
  {
    "formula": "monthlyIncome > (reqAmount / loanTermInMonth) * 1.5",
    "failReason": "Monthly income is low"
  },
  {
    "formula": "creditScore >= 700",
    "failReason": "Credit score too loo"
  }
]
```

### GET: /rules for get rules


## Loan
### POST: /loan apply loan
```
{
    "applicantName": "Armonds first application",
    "creditScore": 20000,
    "monthlyIncome": 1000,
    "requestedAmount": 50,
    "loanTermMonths": 60,
    "address": "119 E Chestnut St, Glendale, CA 91205, USA"
}
```

### Get: /loan get loan by id
