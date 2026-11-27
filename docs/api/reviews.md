# Reviews API reference

Each review has exactly these six fields. String length limits for `author` and `text` count Unicode code points.

| Field | Type | Source and meaning |
|---|---|---|
| `id` | string | The server generates a unique ID for a new review. |
| `productId` | string | The product ID in the request path. |
| `author` | string | Client input with leading and trailing whitespace removed, 1–60 characters after trimming. |
| `rating` | number | Client input, a whole JSON number from 1 to 5. |
| `text` | string | Client input, 0–500 characters, stored as supplied. |
| `createdAt` | string | Server creation time in ISO 8601 UTC, for example `2026-11-17T08:00:00.000Z`. |

Examples run in order against a fresh server and share its in-memory state. The `…` values in the example responses stand for runtime values such as a generated review ID or creation time. The common error codes and response shape are in [the API overview](README.md#error-responses).

## GET /api/health

| Name | Type | Required | Limits | Default |
|---|---|---|---|---|
| — | — | — | No request parameters or body. | — |

| Status | Code | When |
|---|---|---|
| 200 | — | The API answers with `{"ok":true}`. |
| 500 | `INTERNAL` | An unexpected server error occurred. |

### Health-1. Server available

```http
GET /api/health
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"ok":true}
```

## GET /api/products/:id/reviews

| Name | Type | Required | Limits | Default |
|---|---|---|---|---|
| `id` (path) | string | Yes | Existing product ID. | — |
| `limit` (query) | decimal integer | No | One value, digits only, 1–50 inclusive. | 10 |
| `page` (query) | decimal integer | No | One value, digits only, 1–9,007,199,254,740,991 inclusive. | 1 |

Other query parameter names are ignored. A duplicate key for `limit` or `page` is invalid. The server checks product existence before validating pagination.

| Status | Code | When |
|---|---|---|
| 200 | — | The product exists and pagination is valid. |
| 400 | `VALIDATION` | The product exists and one or both pagination parameters are invalid. The `fields` object names each invalid parameter. |
| 404 | `NOT_FOUND` | The product ID does not identify a shop product. |
| 500 | `INTERNAL` | An unexpected server error occurred. |

A 200 response has exactly four fields. `reviews` is an array of review objects, newest creation first. A review created later is first even when the timestamps match. `page` and `limit` are the effective integer values. `total` counts all current reviews for the product before pagination. A page starts after `(page - 1) × limit` reviews. Beyond the end, `reviews` is empty and `total` still counts all of the product's reviews.

### List-1. Default page

```http
GET /api/products/cap/reviews
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "reviews":[
    {"id":"r2","productId":"cap","author":"Lan","rating":4,"text":"Good colour, a little small.","createdAt":"2026-11-05T10:40:00.000Z"},
    {"id":"r1","productId":"cap","author":"Minh","rating":5,"text":"Fits well, the strap is easy to adjust.","createdAt":"2026-11-02T03:15:00.000Z"}
  ],
  "page":1,"limit":10,"total":2
}
```

### List-2. Second page

```http
GET /api/products/cap/reviews?limit=1&page=2
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"reviews":[{"id":"r1","productId":"cap","author":"Minh","rating":5,"text":"Fits well, the strap is easy to adjust.","createdAt":"2026-11-02T03:15:00.000Z"}],"page":2,"limit":1,"total":2}
```

### List-3. Past the end

```http
GET /api/products/cap/reviews?limit=1&page=3
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"reviews":[],"page":3,"limit":1,"total":2}
```

### List-4. Invalid pagination (D1)

```http
GET /api/products/cap/reviews?limit=2.5&page=0
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"error":{"code":"VALIDATION","message":"The pagination parameters are invalid.","fields":{"limit":"Must be a whole number from 1 to 50.","page":"Must be a whole number from 1 to 9007199254740991."}}}
```

### List-5. Limit above 50 (D1)

```http
GET /api/products/cap/reviews?limit=100
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"error":{"code":"VALIDATION","message":"The pagination parameters are invalid.","fields":{"limit":"Must be a whole number from 1 to 50."}}}
```

### List-6. Unknown product

```http
GET /api/products/kimono/reviews
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":{"code":"NOT_FOUND","message":"The product was not found."}}
```

## POST /api/products/:id/reviews

| Name | Type | Required | Limits | Default |
|---|---|---|---|---|
| `id` (path) | string | Yes | Existing product ID. | — |
| `author` (body) | string | Yes | Trim whitespace, then require 1–60 characters. | — |
| `rating` (body) | number | Yes | Whole JSON number from 1 to 5 inclusive. A string such as `"5"` is invalid. | — |
| `text` (body) | string | Yes | 0–500 characters including any surrounding whitespace. | — |

Send a JSON object with `Content-Type: application/json`. Any extra object field is ignored, including client-supplied `id`, `productId`, `createdAt`, and `average`. A missing body or a valid JSON value other than an object has all three required fields invalid.

The server parses the body, checks product existence, validates all review fields, and checks for a duplicate author, in that order. Validation returns all invalid fields in one response. Both validation and conflict leave the stored reviews unchanged. Trimmed case-insensitive author names must be unique within a product. An author may review different products.

| Status | Code | When |
|---|---|---|
| 201 | — | A review was added. The body is the review itself, with `id`, `productId`, and `createdAt` set by the server. |
| 400 | `VALIDATION` | One or more required fields are missing or invalid. |
| 400 | `INVALID_JSON` | The request body cannot be parsed as JSON. |
| 404 | `NOT_FOUND` | The product does not exist. |
| 409 | `CONFLICT` | The product already has a review from the same author. |
| 413 | `PAYLOAD_TOO_LARGE` | The JSON parser's 100 KiB body limit was exceeded. |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | A body is sent with a missing or unsupported media type, or with an unsupported charset or content encoding. |
| 500 | `INTERNAL` | An unexpected server error occurred. |

### Create-1. Trimming and server fields (D2)

```http
POST /api/products/tote/reviews
Content-Type: application/json

{"author":"  An  ","rating":5,"text":"  Nice bag.  ","id":"r1","productId":"cap","createdAt":"2000-01-01T00:00:00.000Z","average":1}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"id":"…","productId":"tote","author":"An","rating":5,"text":"  Nice bag.  ","createdAt":"…"}
```

### Create-2. Empty text (D2)

```http
POST /api/products/tote/reviews
Content-Type: application/json

{"author":"Binh","rating":5,"text":""}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"id":"…","productId":"tote","author":"Binh","rating":5,"text":"","createdAt":"…"}
```

### Create-3. All invalid fields

```http
POST /api/products/tote/reviews
Content-Type: application/json

{"author":"  ","rating":"5","text":42}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"error":{"code":"VALIDATION","message":"The review has invalid fields.","fields":{"author":"Must be a string with 1 to 60 characters after trimming.","rating":"Must be a whole JSON number from 1 to 5.","text":"Must be a string with at most 500 characters."}}}
```

### Create-4. Missing text (D2)

```http
POST /api/products/tote/reviews
Content-Type: application/json

{"author":"Mai","rating":4}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"error":{"code":"VALIDATION","message":"The review has invalid fields.","fields":{"text":"Must be a string with at most 500 characters."}}}
```

### Create-5. Duplicate author (D3)

```http
POST /api/products/tote/reviews
Content-Type: application/json

{"author":"  an  ","rating":1,"text":"Second review for the tote."}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"CONFLICT","message":"This author already reviewed this product."}}
```

### Create-6. Same author, different product

```http
POST /api/products/hoodie/reviews
Content-Type: application/json

{"author":"An","rating":4,"text":"Warm and soft."}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"id":"…","productId":"hoodie","author":"An","rating":4,"text":"Warm and soft.","createdAt":"…"}
```

### Create-7. Unknown product with invalid fields (D5)

```http
POST /api/products/kimono/reviews
Content-Type: application/json

{"author":"","rating":"5","text":false}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":{"code":"NOT_FOUND","message":"The product was not found."}}
```

### Create-8. Malformed JSON (R11)

```http
POST /api/products/cap/reviews
Content-Type: application/json

{"author":"An","rating":5,
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"error":{"code":"INVALID_JSON","message":"The request body is not valid JSON."}}
```

### Create-9. Unsupported media type

```http
POST /api/products/cap/reviews
Content-Type: text/plain

{"author":"An","rating":5,"text":"Nice."}
```

```http
HTTP/1.1 415 Unsupported Media Type
Content-Type: application/json

{"error":{"code":"UNSUPPORTED_MEDIA_TYPE","message":"Use application/json with a supported charset and content encoding."}}
```

The 413 body limit and unexpected 500 are documented above. The runnable examples use small bodies and exercise normal server operation.

## GET /api/products/:id/rating

| Name | Type | Required | Limits | Default |
|---|---|---|---|---|
| `id` (path) | string | Yes | Existing product ID. | — |

| Status | Code | When |
|---|---|---|
| 200 | — | The product exists. |
| 404 | `NOT_FOUND` | The product ID does not identify a shop product. |
| 500 | `INTERNAL` | An unexpected server error occurred. |

A 200 response contains `productId` (string), `count` (integer), and `average` (number or null). `count` is the number of current reviews for that product. `average` is the arithmetic mean of those ratings rounded to two decimal places and returned as a JSON number without fixed-width formatting. For zero reviews the average is null.

### Rating-1. Rounded average

Create-1 and Create-2 added two ratings of 5 to the seed rating of 3 for the tote.

```http
GET /api/products/tote/rating
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"productId":"tote","count":3,"average":4.33}
```

### Rating-2. No reviews (D4)

```http
GET /api/products/somi/rating
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"productId":"somi","count":0,"average":null}
```

### Rating-3. Unknown product

```http
GET /api/products/kimono/rating
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":{"code":"NOT_FOUND","message":"The product was not found."}}
```

## DELETE /api/reviews/:id

| Name | Type | Required | Limits | Default |
|---|---|---|---|---|
| `id` (path) | string | Yes | ID of an existing review. | — |

| Status | Code | When |
|---|---|---|
| 204 | — | The review was removed. The body is empty. |
| 404 | `NOT_FOUND` | The review ID was never assigned or has already been deleted. |
| 500 | `INTERNAL` | An unexpected server error occurred. |

The deleted review leaves its product's list and rating immediately. Its author can review that product again. New reviews get fresh IDs, including when the author creates a replacement review.

### Delete-1. Remove a seed review

```http
DELETE /api/reviews/r1
```

```http
HTTP/1.1 204 No Content
```

### Delete-2. Already removed

```http
DELETE /api/reviews/r1
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":{"code":"NOT_FOUND","message":"The review was not found."}}
```

### Delete-3. List after removal

```http
GET /api/products/cap/reviews
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"reviews":[{"id":"r2","productId":"cap","author":"Lan","rating":4,"text":"Good colour, a little small.","createdAt":"2026-11-05T10:40:00.000Z"}],"page":1,"limit":10,"total":1}
```

### Delete-4. Rating after removal

```http
GET /api/products/cap/rating
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"productId":"cap","count":1,"average":4}
```

### Delete-5. Author can review again

```http
POST /api/products/cap/reviews
Content-Type: application/json

{"author":"Minh","rating":3,"text":"Updated review."}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"id":"…","productId":"cap","author":"Minh","rating":3,"text":"Updated review.","createdAt":"…"}
```

## Unknown API routes (R12)

An unknown path or unmatched method under `/api` returns 404 with the same JSON error shape. A path parameter with invalid percent encoding is treated as an unmatched path. The example is shown as text so it is not sent by contract-check. Check C24 exercises the unknown route.

```text
GET /api/nope

HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":{"code":"NOT_FOUND","message":"The API route was not found."}}
```

## Changes
