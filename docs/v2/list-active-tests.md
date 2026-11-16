---
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="List Active Tests"
  method="POST"
  endpoint="/v2/project/{project_key}/active-tests"
  description="Every running experiment, or every concluded one, with how each did: visitors, per-variant conversion rates, the best variant and its uplift, and the confidence reached against the threshold that test needs. One call instead of a result request per test. It changes nothing."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/active-tests"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |

## Body

A JSON object. Every field is optional unless marked required. It is a POST because the fields are typed (numbers, booleans, lists); nothing is written.

| Field | Type | Description |
|---|---|---|
| `limit` | number | How many to return, 1-30. Default 25. |
| `offset` | number | How many to skip, for paging. Default 0. |
| `status` | string | `running` (default): live and not concluded. `completed`: concluded tests, newest first. |
| `completed_after` | string | `YYYY-MM-DD`, inclusive. Only tests concluded on or after this date. Implies `completed`. |
| `completed_before` | string | `YYYY-MM-DD`, inclusive. Only tests concluded on or before this date. Implies `completed`. |

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/active-tests" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "limit": 10 }'
```

## Success response

```json
{
  "success": true,
  "status": "running",
  "total_running": 13,
  "returned": 1,
  "offset": 0,
  "tests": [
    {
      "test_id": 1234,
      "test_name": "Homepage hero badge",
      "url": "https://www.example.com/",
      "type": "a-b",
      "status": "live",
      "days_since_created": 17,
      "has_data": true,
      "visitors": 1520,
      "arms": [
        { "variant": "0", "visitors": 760, "conversions": 61, "rate_pct": 8.03 },
        { "variant": "Variant 1", "visitors": 760, "conversions": 70, "rate_pct": 9.21 }
      ],
      "best_variant": "Variant 1",
      "uplift_pct": 14.7,
      "confidence_achieved": 79.4,
      "confidence_required": 90,
      "meets_threshold": false,
      "enough_data": true,
      "callable": false,
      "evidence": "enough data to read"
    }
  ]
}
```

`callable` is `true` only when the test's confidence bar is cleared **and** it has enough data (7 days, 25 conversions in every arm). Decide "ready" on `callable`, not on confidence alone. A test with `has_data: false` has collected nothing yet.

AI clients get the same read as the `list_active_tests` tool in the Mida MCP server.

## Errors

| Status | Meaning |
|---|---|
| `400` | A bad argument; the body says which and what not to conclude |
| `401` | Missing or wrong API key |
| `503` | The read failed on our side; try again |

</ApiEndpointLayout>
