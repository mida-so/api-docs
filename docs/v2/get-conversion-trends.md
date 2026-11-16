---
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Get Conversion Trends"
  method="POST"
  endpoint="/v2/project/{project_key}/conversion-trends"
  description="Per-variant, per-day enrollments and conversions for every running experiment, from an hourly rollup at most an hour old. The last two complete days are compared with the rest of the window, and drops and spikes are already flagged. It changes nothing."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/conversion-trends"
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
| `days` | number | Window in days, 3-14. Default 7. |
| `test_ids` | array of integers | Only these experiments. Default: every running experiment. |
| `include_control` | boolean | Include Control (variant `"0"`). Default `true`. |

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/conversion-trends" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "days": 7 }'
```

## Success response

```json
{
  "success": true,
  "days_window": 7,
  "recent_days": 2,
  "total_running": 1,
  "flagged": [],
  "tests": [
    {
      "test_id": 1234,
      "test_name": "Homepage hero badge",
      "type": "a-b",
      "variants": [
        {
          "variant_id": "0",
          "name": "Control",
          "recent": { "visitors": 210, "conversions": 17, "rate_pct": 8.1 },
          "baseline": { "visitors": 540, "conversions": 44, "rate_pct": 8.15 },
          "change_pct": -0.6,
          "flag": null,
          "days": [{ "day": "2026-11-16", "visitors": 104, "conversions": 8, "rate_pct": 7.69 }]
        }
      ]
    }
  ]
}
```

`flag` is `drop`, `zero_after_converting`, `spike` or `null`. `null` means not flagged; don't re-derive a drop from the numbers. If Control and every variant move the same way, that is a change in traffic, not a broken variant. Today is a partial day: it appears in `days` but not in `recent`.

AI clients get the same read as the `get_conversion_trends` tool in the Mida MCP server.

## Errors

| Status | Meaning |
|---|---|
| `400` | A bad argument; the body says which and what not to conclude |
| `401` | Missing or wrong API key |
| `503` | The read failed on our side; try again |

</ApiEndpointLayout>
