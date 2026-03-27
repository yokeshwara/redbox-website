# Franchise API Integration - Complete Documentation

## Overview
Three franchise APIs have been integrated into the Red Box website with full error handling, loading states, and validation.

---

## API Endpoints Integrated

### 1. Contact Form API
**Endpoint:** `POST http://127.0.0.1:8000/api/franchise/contact/`  
**Base URL:** `https://theredbox-admin-python-xxre.onrender.com`

**Location:** Contact Page (`/app/contact/page.tsx`)  
**Component:** `ContactForm` (`/components/contact-form.tsx`)

**Request Payload:**
```json
{
  "full_name": "string",
  "email": "string",
  "phone": "string",
  "subject": "string",
  "message": "string"
}
```

**Features:**
- Form validation with required fields
- Error handling with user-friendly messages
- Loading state with spinner button
- Success confirmation modal
- Uses `submitContactForm()` from `/lib/franchise-api.ts`

---

### 2. Career/Join Franchise API
**Endpoint:** `POST http://127.0.0.1:8000/api/franchise/career/`  
**Base URL:** `https://theredbox-admin-python-xxre.onrender.com`

**Location:** Home Page - Join Family Section (`/components/sections/join-family.tsx`)

**Request Payload:**
```json
{
  "full_name": "string",
  "email": "string",
  "phone": "string",
  "city": "string",
  "message": "string"
}
```

**Features:**
- Real-time form validation
- Debounced error clearing
- Loading spinner during submission
- Success message with checkmark icon
- Complete form reset after successful submission
- Uses `submitCareerForm()` from `/lib/franchise-api.ts`

---

### 3. Franchise Creation API (Dual Implementation)
**Endpoint:** `POST http://127.0.0.1:8000/api/franchise/public/create/`  
**Base URL:** `https://theredbox-admin-python-xxre.onrender.com`

**Locations:**
1. Franchise Page (`/app/franchise/page.tsx`)
2. Franchise Model Page Modal (`/app/franchise-model/page.tsx`)

**Request Payload:**
```json
{
  "full_name": "string",
  "email": "string",
  "phone": "string",
  "location": "string",
  "business_experience": "string",
  "investment_capacity": "string",
  "notes": "string",
  "profile_image": "file (optional)",
  "status": "pending"
}
```

**Form Fields:**
- Full Name (text, required)
- Email (email, required)
- Phone (tel, required)
- Location (text, required)
- Business Experience (select, required)
  - 0-2 years
  - 2-5 years
  - 5-10 years
  - 10+ years
- Investment Capacity (select, required)
  - 10-20 Lakhs
  - 20-30 Lakhs
  - 30-50 Lakhs
  - 50+ Lakhs
- Profile Photo (file upload, optional)
- Additional Information (textarea, required)

**Features:**
- File upload support for profile images
- FormData handling for multipart/form-data
- All fields disabled during submission
- Error messages with AlertCircle icon
- Success confirmation with 4-second auto-close
- Uses `submitFranchiseCreateForm()` from `/lib/franchise-api.ts`

---

## API Client Implementation

**File:** `/lib/franchise-api.ts`

### Exported Functions:

#### 1. `submitContactForm(data: ContactFormData)`
Submits contact form data to the contact endpoint.

#### 2. `submitCareerForm(data: CareerFormData)`
Submits career/join franchise form data to the career endpoint.

#### 3. `submitFranchiseCreateForm(data: FranchiseCreateFormData)`
Submits complete franchise application with file upload support.

### Error Handling:
- Network errors caught and displayed to user
- API error responses parsed and shown
- Console logging with `[v0]` prefix for debugging
- User-friendly error messages

---

## Console Logging

All API calls include debug logging with `[v0]` prefix:

```javascript
console.log('[v0] Submitting contact form to:', url);
console.log('[v0] Contact form data:', data);
console.log('[v0] Contact form submitted successfully:', result);
console.error('[v0] Contact form error:', error);
```

This helps with debugging during development.

---

## Base URL Configuration

All APIs use the production base URL:
```
https://theredbox-admin-python-xxre.onrender.com
```

This is hardcoded in `/lib/franchise-api.ts`. To change it for different environments, update the `API_BASE_URL` constant.

---

## Form Validation & Error States

### Contact Form
- All fields are required
- Email validation (HTML5)
- Phone number validation (tel input)
- Error alert shown if submission fails
- Success message displayed for 4 seconds

### Career Form
- All fields required
- City field auto-clears errors on change
- Loading spinner prevents duplicate submissions
- Success modal with auto-close

### Franchise Application
- All fields except profile image are required
- Investment capacity options in Lakhs
- Business experience in years
- Profile image optional but recommended
- Disabled state on all fields during submission
- File name displayed after selection

---

## Testing the Integration

### Contact Form (Contact Page)
1. Navigate to `/contact`
2. Fill in all required fields
3. Submit and wait for API response
4. Check browser console for `[v0]` logs

### Career Form (Home Page)
1. Scroll to "Join The Red Box Family" section on home page
2. Fill in all fields
3. Submit form
4. Verify success message appears

### Franchise Application (Franchise Pages)
1. Navigate to `/franchise` or `/franchise-model`
2. Fill in all required fields
3. Optionally upload profile image
4. Submit application
5. Confirm success message

---

## Requirements Met

✅ Contact Form API integrated (`/api/franchise/contact/`)  
✅ Career Form API integrated (`/api/franchise/career/`)  
✅ Franchise Creation API integrated (`/api/franchise/public/create/`)  
✅ File upload support for profile images  
✅ Error handling with user-friendly messages  
✅ Loading states with spinners  
✅ Console logging for debugging  
✅ Implemented on both Franchise page and Franchise modal  
✅ Production base URL configured  
✅ Form field mapping matches API requirements  

---

## Future Enhancements

- Add form field validation library (e.g., React Hook Form, Zod)
- Implement field-level error messages
- Add CAPTCHA for spam prevention
- Implement form auto-save to localStorage
- Add progress indicators for multi-step forms
- Implement rate limiting on client side
- Add confirmation modal before final submission
