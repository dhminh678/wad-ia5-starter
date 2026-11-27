import { randomUUID } from 'node:crypto';
import express from 'express';
import { PRODUCTS, SEED_REVIEWS } from './data.js';

export const app = express();

const productIds = new Set(PRODUCTS.map(({ id }) => id));
// The seed reviews are already in creation order. Map preserves insertion order.
const reviews = new Map(SEED_REVIEWS.map((review) => [review.id, review]));
const reviewIdPrefix = randomUUID();
let nextReviewNumber = 1;

const REVIEWS_PATH = '/api/products/:id/reviews';
const MAX_PAGE = Number.MAX_SAFE_INTEGER;
const MAX_LIMIT = 50;

function sendError(res, status, code, message, fields) {
  const error = { code, message };
  if (fields) error.fields = fields;
  return res.status(status).json({ error });
}

function requireProduct(req, res, next) {
  if (!productIds.has(req.params.id)) {
    return sendError(res, 404, 'NOT_FOUND', 'The product was not found.');
  }
  next();
}

function sendUnsupportedMediaType(res) {
  return sendError(
    res, 415, 'UNSUPPORTED_MEDIA_TYPE',
    'Use application/json with a supported charset and content encoding.',
  );
}

function requireJsonMediaType(req, res, next) {
  const hasBody = Number(req.get('Content-Length')) > 0 || req.get('Transfer-Encoding') !== undefined;
  if (hasBody && !req.is('application/json')) {
    return sendUnsupportedMediaType(res);
  }
  next();
}

function readPaginationValue(value, defaultValue, maximum) {
  if (value === undefined) return defaultValue;
  if (typeof value !== 'string' || !/^[0-9]+$/.test(value)) return null;
  const number = Number(value);
  return Number.isSafeInteger(number) && number >= 1 && number <= maximum ? number : null;
}

function reviewsFor(productId) {
  return [...reviews.values()].filter((review) => review.productId === productId);
}

function sendRouteNotFound(res) {
  return sendError(res, 404, 'NOT_FOUND', 'The API route was not found.');
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.get(REVIEWS_PATH, requireProduct, (req, res) => {
  const { limit: rawLimit, page: rawPage } = req.query;
  const limit = readPaginationValue(rawLimit, 10, MAX_LIMIT);
  const page = readPaginationValue(rawPage, 1, MAX_PAGE);
  const fields = {};
  if (limit === null) fields.limit = `Must be a whole number from 1 to ${MAX_LIMIT}.`;
  if (page === null) fields.page = `Must be a whole number from 1 to ${MAX_PAGE}.`;
  if (Object.keys(fields).length) {
    return sendError(res, 400, 'VALIDATION', 'The pagination parameters are invalid.', fields);
  }

  const newestFirst = reviewsFor(req.params.id).reverse();
  const start = (page - 1) * limit;
  return res.json({
    reviews: newestFirst.slice(start, start + limit),
    page,
    limit,
    total: newestFirst.length,
  });
});

const readJson = express.json({ strict: false, limit: '100kb' });

app.post(REVIEWS_PATH, requireJsonMediaType, readJson, requireProduct, (req, res) => {
  const productId = req.params.id;
  const { author: rawAuthor, rating, text } = req.body ?? {};
  const author = typeof rawAuthor === 'string' ? rawAuthor.trim() : '';
  const fields = {};

  if (!author || [...author].length > 60) {
    fields.author = 'Must be a string with 1 to 60 characters after trimming.';
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    fields.rating = 'Must be a whole JSON number from 1 to 5.';
  }
  if (typeof text !== 'string' || [...text].length > 500) {
    fields.text = 'Must be a string with at most 500 characters.';
  }
  if (Object.keys(fields).length) {
    return sendError(res, 400, 'VALIDATION', 'The review has invalid fields.', fields);
  }

  const authorKey = author.toLowerCase();
  if (reviewsFor(productId).some((review) => review.author.toLowerCase() === authorKey)) {
    return sendError(res, 409, 'CONFLICT', 'This author already reviewed this product.');
  }

  const review = {
    id: `${reviewIdPrefix}-${nextReviewNumber}`,
    productId,
    author,
    rating,
    text,
    createdAt: new Date().toISOString(),
  };
  nextReviewNumber += 1;
  reviews.set(review.id, review);
  return res.status(201).json(review);
});

app.get('/api/products/:id/rating', requireProduct, (req, res) => {
  const productId = req.params.id;
  const productReviews = reviewsFor(productId);
  const count = productReviews.length;
  const sum = productReviews.reduce((total, review) => total + review.rating, 0);
  const average = count === 0 ? null : Math.round((sum * 100) / count) / 100;
  res.json({ productId, count, average });
});

app.delete('/api/reviews/:id', (req, res) => {
  if (!reviews.delete(req.params.id)) {
    return sendError(res, 404, 'NOT_FOUND', 'The review was not found.');
  }
  return res.status(204).end();
});

app.use('/api', (req, res) => sendRouteNotFound(res));

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error instanceof URIError && error.status === 400) return sendRouteNotFound(res);
  if (error.status === 400) {
    return sendError(res, 400, 'INVALID_JSON', 'The request body is not valid JSON.');
  }
  if (error.status === 413) {
    return sendError(res, 413, 'PAYLOAD_TOO_LARGE', 'The JSON body exceeds 100 KiB.');
  }
  if (error.status === 415) return sendUnsupportedMediaType(res);
  return sendError(res, 500, 'INTERNAL', 'An unexpected server error occurred.');
});

export default app;
