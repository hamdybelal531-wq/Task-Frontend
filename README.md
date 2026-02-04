This frontend was built with Next.js and includes a complete authentication system.

## What We Built

### Authentication Pages

**Register Page** (`/register`): User registration with form validation using React Hook Form

- Fields: Full Name, Email, Password, Confirm Password, Mobile Country Code, Mobile Number
- Validation: Required fields, email format, password length, password confirmation

**Login Page** (`/login`): Simple login form with email and password

- Basic form validation with HTML5 required attributes
- Stores authentication token in localStorage

**Verify Page** (`/verify`): Email verification with 6-digit code input

- Test code: 123456
- Form validation for 6-digit code format

**Dashboard Page** (`/dashboard`): Protected user dashboard

- Shows personalized welcome message: "Hello, [User Name]!"
- Displays user information and status cards
- Requires authentication token to access

### Technical Implementation

**Next.js 16.1.6** with App Router
**TypeScript** for type safety
**Tailwind CSS 4** for styling
**React Hook Form** for advanced form validation (register and verify pages)
**Responsive design** with modern UI components
**Authentication flow**: Register → Verify → Login → Dashboard

## Setup

1. Install dependencies: `npm install`
2. Set API URL in `src/app/constants.ts`
3. Run: `npm run dev`

## Test Flow

1. Register at `/register`
2. Verify with code `123456` at `/verify`
3. Login at `/login`
4. Access dashboard at `/dashboard`
