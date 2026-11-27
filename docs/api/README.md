# Reviews API

The shop uses the eight product IDs in `src/data.js`: `tshirt`, `hoodie`, `somi`, `cap`, `tote`, `socks`, `jacket`, and `scarf`. Each server start loads the three seed reviews from that file (`r1` and `r2` for `cap`, `r3` for `tote`). Reviews and subsequent changes live in memory for that server run.

| Method | Path | What it does |
|---|---|---|
| `GET` | `/api/health` | Reports that the server is running. |
| `GET` | `/api/products/:id/reviews` | Lists a product's reviews newest first, one page at a time. |
| `POST` | `/api/products/:id/reviews` | Adds one review to a product. |
| `GET` | `/api/products/:id/rating` | Returns the current review count and average for a product. |
| `DELETE` | `/api/reviews/:id` | Removes a review by its ID. |

See [request fields, responses, and examples](reviews.md).

## Error responses

All responses for the documented methods are JSON with media type `application/json`, except the successful `DELETE`, which has status 204 and an empty body. Every error has a single top-level `error` object with a string `code` and a human-readable, one-sentence `message`. The `fields` object is required for `VALIDATION` and omitted for all other codes. It contains one message per invalid field and omits valid fields.

```json
{"error":{"code":"VALIDATION","message":"The review has invalid fields.","fields":{"rating":"Must be a whole JSON number from 1 to 5."}}}
```

| Code | Status | Meaning |
|---|---|---|
| `VALIDATION` | 400 | A review field or a recognized pagination parameter is invalid. |
| `INVALID_JSON` | 400 | The server could not parse the request body as JSON. |
| `NOT_FOUND` | 404 | The product, review, or API route could not be found. |
| `CONFLICT` | 409 | The author already has a review for this product. |
| `PAYLOAD_TOO_LARGE` | 413 | The JSON body exceeds 100 KiB after decompression. |
| `UNSUPPORTED_MEDIA_TYPE` | 415 | The request body is not sent as `application/json`, or its charset or content encoding is unsupported. |
| `INTERNAL` | 500 | An unexpected server error prevented the request from completing. |

## Decisions

- **D1.** A supplied `limit` or `page` must be a single string of decimal digits that represents an integer in range (1–50 for `limit` and 1–9,007,199,254,740,991 for `page`), with `400 VALIDATION` for every offending parameter and defaults of 10 and 1 respectively only when absent, as shown in [List-1](reviews.md#list-1-default-page), [List-4](reviews.md#list-4-invalid-pagination-d1), and [List-5](reviews.md#list-5-limit-above-50-d1).
- **D2.** The `text` field is required, may be empty, and preserves surrounding whitespace, as shown in [Create-1](reviews.md#create-1-trimming-and-server-fields-d2), [Create-2](reviews.md#create-2-empty-text-d2), and [Create-4](reviews.md#create-4-missing-text-d2).
- **D3.** Author equality on the same product uses trimmed, case-insensitive names via JavaScript's `toLowerCase()` and preserves the submitted letter case in the stored author, as shown in [Create-1](reviews.md#create-1-trimming-and-server-fields-d2) and [Create-5](reviews.md#create-5-duplicate-author-d3).
- **D4.** A product with no reviews has `count: 0` and `average: null`, as shown in [Rating-2](reviews.md#rating-2-no-reviews-d4).
- **D5.** With a successfully parsed body, an unknown product returns `404 NOT_FOUND` before any review field validation, as shown in [Create-7](reviews.md#create-7-unknown-product-with-invalid-fields-d5).

## Changes
