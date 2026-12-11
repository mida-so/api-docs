---
sidebar_position: 2
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Get My Testing History"
  method="GET"
  endpoint="/v2/project/{project_key}/corpus/my-history"
  description="What this project has learned from its own finished experiments: which kinds of change it tried and how they did, where it tests, its biggest wins and the kinds of change it has never tried."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/corpus/my-history"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |

## Example

```bash
curl "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/corpus/my-history" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY"
```

## Success response

```json
{
  "success": true,
  "tests_labelled": 40,
  "tests_readable": 22,
  "tests_won": 3,
  "win_rate_percent": 13.6,
  "measurable_share_percent": 55,
  "covers": {
    "first_concluded": "2025-02-10",
    "last_concluded": "2026-11-06",
    "tests_without_a_date": 4
  },
  "variant_rows": {
    "wins": 3,
    "losses": 4,
    "flats": 30,
    "underpowered": 9
  },
  "unreadable": {
    "unmeasured": 2,
    "no_control": 9,
    "no_change": 7
  },
  "tried": [
    {
      "change_type": "headline",
      "tests": 9,
      "wins": 1,
      "win_rate": 11.1
    },
    {
      "change_type": "layout",
      "tests": 6,
      "wins": 2,
      "win_rate": 33.3
    }
  ],
  "pages_tested": [
    {
      "page_kind": "home",
      "tests": 14,
      "wins": 2
    },
    {
      "page_kind": "pricing",
      "tests": 5,
      "wins": 1
    }
  ],
  "biggest_wins": [
    {
      "test_id": 1180,
      "change_type": "layout",
      "page_kind": "home",
      "lift": 24.1,
      "visitors": 14373,
      "conversions": 152,
      "win_probability_pct": 96,
      "p_value": 0.036272,
      "what_changed": "Moved the customer logos above the fold"
    }
  ],
  "never_tried": [
    {
      "change_type": "social_proof",
      "population_win_rate": 12.9,
      "population_tests": 194,
      "population_companies": 77
    }
  ]
}
```

The numbers above are illustrative. The response also carries a `how_to_read` string.

### Response fields

| Field | Type | Description |
|---|---|---|
| `tests_labelled`, `tests_readable`, `tests_won` | integer | Counts of experiments: all finished ones, those that produced a readable result, and those that won |
| `measurable_share_percent` | number | The share of finished experiments that produced a readable result. A low share means the tests are not getting enough data |
| `covers` | object | The span the counts cover. It is every finished experiment in the project and cannot be filtered by date |
| `variant_rows` | object | Counts of variants, not experiments. `underpowered` are flat results that never reached the sample floor |
| `unreadable` | object | Why some experiments could not be read |
| `tried` | array | Each kind of change tried in this project, with tests, wins and win rate |
| `pages_tested` | array | Each kind of page tested, with tests and wins |
| `biggest_wins` | array | The largest winning results, with what was changed |
| `never_tried` | array | Kinds of change this project has not tried, each with the win rate (`population_win_rate`), tests and companies behind that kind across Mida |

The scope is always the project in the path. There is no parameter to read another account.

## Errors

| Status | Meaning |
|---|---|
| `401` | Missing or wrong API key |
| `404` | Project not found |

:::tip Related
For rates across all of Mida, use [Get Testing Benchmarks](./get-testing-benchmarks).
:::

</ApiEndpointLayout>
