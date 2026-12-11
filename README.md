# jovanpro-commerce-test

Playwright tests for the JovanPro storefront and product API.

## Setup

```sh
npm ci
npx playwright install chromium
```

Set the variables in your shell or in a local `config/env/.env.<environment>`
file. `NODE_ENV` selects the file and defaults to `prod`. Shell values take
precedence. Keep local environment files, passwords, and tokens out of Git.

| Variable | Used for |
| --- | --- |
| `BASE_URL` | Storefront URL for UI tests |
| `API_URL` | API base URL for API tests |
| `USERNAME` and `PASSWORD` | Test account email and password for the login test |
| `NON_ADMIN_API_TOKEN` and `ADMIN_API_TOKEN` | Bearer tokens for the corresponding product POST cases |

## Run the tests

Run the UI login test. It opens the login form from the header and checks
that the session changes from `Guest` after sign-in.

```sh
npx playwright test tests/ui/LoginTest.spec.ts
```

Add `--headed` to watch the test in Chromium.

In GitHub Actions, add a test account as repository secrets named
`TEST_USERNAME` and `TEST_PASSWORD`. The workflow passes these to the login
test. The login test is skipped in CI when the credentials are unavailable.

Run all API tests:

```sh
npx playwright test tests/api
```

Run only the product POST tests:

```sh
npx playwright test tests/api/PostProducts.spec.ts
```

The POST suite expects HTTP `403` for unauthenticated and non-admin requests
and HTTP `201` for admin requests. Each authenticated case is skipped if its
token is missing. Set `API_URL` to your test API before supplying an admin
token. The admin case creates an inactive product.
