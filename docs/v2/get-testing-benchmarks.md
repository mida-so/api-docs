---
sidebar_position: 1
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Get Testing Benchmarks"
  method="GET"
  endpoint="/v2/project/{project_key}/corpus/benchmarks"
  description="Win rates across concluded Mida experiments, ranked by one dimension: the kind of change, the kind of page or the industry. Use it to see what usually works before you build a test."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/corpus/benchmarks"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `dimension` | string | No | What to rank by: `change_type`, `page_kind` or `industry`. Defaults to `change_type`. Any other value is read as `change_type`. |

## Example

```bash
curl "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/corpus/benchmarks?dimension=change_type" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY"
```

## Success response

```json
{
  "success": true,
  "dimension": "change_type",
  "base_rate_percent": 13.5,
  "total_tests": 5000,
  "data_regions": [
    "US",
    "EU"
  ],
  "buckets": [
    {
      "bucket": "layout",
      "tests": 900,
      "companies": 150,
      "wins": 153,
      "losses": 120,
      "win_rate_percent": 17,
      "vs_base_points": 3.5,
      "ci_low": 14.7,
      "ci_high": 19.6,
      "confident": true
    },
    {
      "bucket": "headline",
      "tests": 600,
      "companies": 180,
      "wins": 66,
      "losses": 60,
      "win_rate_percent": 11,
      "vs_base_points": -2.5,
      "ci_low": 8.7,
      "ci_high": 13.8,
      "confident": false
    }
  ]
}
```

The numbers above are illustrative. The response also carries `how_to_read` and `one_dimension_only` strings that explain the limits of the data.

### Response fields

| Field | Type | Description |
|---|---|---|
| `base_rate_percent` | number | The win rate across every readable test, whichever dimension you asked for |
| `total_tests` | integer | Every readable test behind the base rate. The buckets do not sum to it |
| `buckets[].tests`, `buckets[].companies` | integer | How many tests and how many distinct companies are behind the bucket |
| `buckets[].win_rate_percent` | number | How often tests in this bucket won. It says nothing about how big the wins were |
| `buckets[].vs_base_points` | number | The bucket's win rate minus the base rate, in percentage points |
| `buckets[].ci_low`, `buckets[].ci_high` | number | The confidence interval around the win rate |
| `buckets[].confident` | boolean | `true` only when the bucket still stands after correcting for comparing many buckets at once. Treat the rest as a direction, not a finding |

Most tests are flat, so a low base rate is normal. Quote the test and company counts with any rate. Each call ranks one dimension alone: do not combine buckets from two calls into one claim.

## Errors

| Status | Meaning |
|---|---|
| `401` | Missing or wrong API key |
| `404` | Project not found |

:::tip Related
For this project's own results, use [Get My Testing History](./get-my-testing-history). For examples, use [Find Similar Tests](./find-similar-tests).
:::

</ApiEndpointLayout>
