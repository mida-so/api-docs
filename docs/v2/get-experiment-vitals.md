---
sidebar_position: 44
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Get Experiment Vitals"
  method="GET"
  endpoint="/v2/project/{project_key}/experiment-vitals"
  description="Check whether experiments can still be trusted: the six Experiment Vitals checks the dashboard shows behind the heart icon. Call it before reading a result."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment-vitals"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `test_ids` | string | No | Up to 20 experiment IDs, comma-separated, for example `1234,1250`. Concluded experiments are allowed. Leave it out to check every running experiment in the project. |

## Example

```bash
curl "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment-vitals?test_ids=1234" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY"
```

## Success response

```json
{
  "success": true,
  "generated_at": "2026-11-20T09:14:02.000Z",
  "checked": 1,
  "needs_attention": [],
  "all_clear": true,
  "traffic_flags": [],
  "tests": [
    {
      "test_id": 1234,
      "test_name": "Homepage hero headline",
      "url": "https://www.example.com/",
      "type": "a-b",
      "overall": "ok",
      "still_collecting": false,
      "headline": "All clear",
      "monitored": true,
      "last_checked_at": "2026-11-20 09:06:27",
      "rows": [
        {
          "key": "data",
          "label": "Data Tracking",
          "status": "ok",
          "code": "receiving",
          "summary": "203 visitors in the last 24 hours. Normal: about 200 a day.",
          "facts": {
            "enrollments_24h": 203,
            "expected_24h": 199.86,
            "last_enrollment_at": "2026-11-20 09:00:00"
          }
        },
        {
          "key": "conversion",
          "label": "Conversion Tracking",
          "status": "ok",
          "code": "receiving",
          "summary": "9 conversions in the last 24 hours.",
          "facts": {
            "conversions_24h": 9,
            "expected_24h": 7.29,
            "last_conversion_at": "2026-11-20 09:00:00",
            "server_side_goal": false
          }
        },
        {
          "key": "runtime",
          "label": "Minimum Runtime",
          "status": "ok",
          "code": "full_week",
          "summary": "Running for 24 days. A full week completes in 4 days.",
          "facts": {
            "days_run": 24
          }
        },
        {
          "key": "conduct",
          "label": "Experimentation Conduct",
          "status": "ok",
          "code": "no_changes",
          "summary": "No setup changes since launch.",
          "facts": {
            "changes": 0
          }
        },
        {
          "key": "srm",
          "label": "Sample Ratio Mismatch (SRM)",
          "status": "ok",
          "code": "balanced",
          "summary": "Visitors are splitting as configured.",
          "facts": {}
        },
        {
          "key": "guardrails",
          "label": "Guardrails",
          "status": "na",
          "code": "no_guardrails",
          "summary": "No guardrails set. Mark a secondary metric as a guardrail under Manage Metrics.",
          "facts": {
            "guardrails": 0
          }
        }
      ],
      "entry_page": {
        "code": "enrolling",
        "summary": "248 of the 304 visitors who loaded this page in the last 3 days entered the test.",
        "facts": {
          "page_visitors": 304,
          "enrolled": 248,
          "window_days": 2.6
        }
      }
    }
  ],
  "others": []
}
```

The response also carries a `reading_note` string that explains how to read the rows. It is left out of the example above.

### The six checks

| `key` | Check | What it answers |
|---|---|---|
| `data` | Data Tracking | Are visitors still entering the experiment? |
| `conversion` | Conversion Tracking | Is the goal still recording conversions? |
| `runtime` | Minimum Runtime | Has it run for a full week? |
| `conduct` | Experimentation Conduct | Was the setup changed after launch? |
| `srm` | Sample Ratio Mismatch | Are visitors splitting as configured? |
| `guardrails` | Guardrails | Has a guardrail metric been breached? |

### Statuses

| `status` | Meaning |
|---|---|
| `ok` | The check passed. |
| `warning` | Something to watch. |
| `critical` | The check confirmed a break. |
| `waiting` | Not enough data yet. This is not a fault. |
| `na` | Does not apply to this setup. |

Each row's `status` and `summary` are the same ones shown in the dashboard. Report them as written.

### Other fields

| Field | Type | Description |
|---|---|---|
| `checked` | integer | How many experiments were checked |
| `needs_attention` | array | The experiments with a `warning` or `critical` row, each with its `issues` |
| `all_clear` | boolean | `true` when nothing needs attention |
| `tests[].still_collecting` | boolean | `true` when the experiment is healthy so far but too young to judge |
| `tests[].entry_page` | object | Compares enrollments with page views on the experiment's own page. Not one of the six checks. Absent when it could not be read |

## Errors

| Status | Meaning |
|---|---|
| `400` | An ID in `test_ids` is not a number, or more than 20 were sent |
| `401` | Missing or wrong API key |
| `404` | Project not found |

:::tip Related
For who is winning, use [Get Experiment Result](./get-experiment-result).
:::

</ApiEndpointLayout>
