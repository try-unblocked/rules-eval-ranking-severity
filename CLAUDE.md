# Project Rules

## Security (MUST)
- **Must** use parameterized queries for all database operations — string concatenation in SQL is forbidden to prevent SQL injection
- **Must** sanitize all user-generated content before rendering in HTML to prevent XSS attacks — use a sanitization library like DOMPurify
- **Must** include CSRF tokens in all state-changing form submissions and validate them server-side
- **Must** never hardcode secrets, API keys, or credentials in source code — use environment variables or a secrets manager
- **Must** validate and sanitize all user input on the server side — never trust client-side validation alone

## API Design (SHOULD)
- **Should** version all API endpoints using URL path prefixes (e.g., `/api/v1/resource`)
- **Should** implement cursor-based pagination for list endpoints to handle large datasets efficiently
- **Should** return errors in a consistent format: `{ "error": { "code": "ERROR_CODE", "message": "Human readable message", "details": {} } }`
- **Should** include OpenAPI/Swagger documentation for all public endpoints
- **Should** mark deprecated endpoints with `Deprecation` and `Sunset` response headers

## CSS & Styling (CAN)
- **Can** use BEM naming convention for CSS classes (e.g., `.block__element--modifier`)
- **Can** use CSS custom properties (variables) instead of hardcoded color/spacing values for theming support
- **Can** write mobile-first media queries — start with mobile styles, then add `min-width` breakpoints
- **Can** avoid using `!important` — prefer increasing specificity or restructuring selectors
- **Can** use `transform` and `opacity` for CSS animations instead of properties that trigger layout (e.g., `width`, `height`, `top`, `left`)
