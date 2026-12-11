---
sidebar_position: 3
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Find Similar Tests"
  method="GET"
  endpoint="/v2/project/{project_key}/corpus/similar-tests"
  description="Anonymised examples of what other companies changed on the same kind of page, and whether it won or lost. Company names, test names and exact wording are never returned."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/corpus/similar-tests"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `page_kind` | string | Yes | The kind of page: `home`, `landing`, `detail`, `pricing`, `checkout`, `cart`, `lead_capture`, `listing`, `content` or `account`. |
| `industry` | string | No | The industry to look in. Leave it out to use the industry of this project's own history. |
| `limit` | integer | No | How many examples to return. Default 10, maximum 25. |

## Example

```bash
curl "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/corpus/similar-tests?page_kind=pricing&limit=2" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY"
```

## Success response

```json
{
  "success": true,
  "industry": "Software",
  "industry_resolved_from": "this account's own history",
  "page_kind": "pricing",
  "comparable_tests": 38,
  "companies": 16,
  "wins": 5,
  "data_regions": [
    "US",
    "EU"
  ],
  "examples": [
    {
      "change_type": "styling",
      "verdict": "win",
      "lift_percent": 18.4,
      "visitors": 2026,
      "what_changed": "Shortened the feature list under each plan and enlarged the remaining text"
    },
    {
      "change_type": "price_framing",
      "verdict": "loss",
      "lift_percent": -9.2,
      "visitors": 3110,
      "what_changed": "Showed the annual price first with the monthly price as a toggle"
    }
  ]
}
```

The numbers above are illustrative. The response also carries a `how_to_read` string.

Check `comparable_tests` and `companies` before you rely on the examples: a handful of tests is an anecdote, not evidence. The examples describe the kind of change to try. They are not copy to reuse.

When `industry` is left out and this project has no industry on record, the response has no examples and carries a `note` saying so.

## Errors

| Status | Meaning |
|---|---|
| `400` | `page_kind` is missing |
| `401` | Missing or wrong API key |
| `404` | Project not found |

:::tip Related
For win rates by kind of change, use [Get Testing Benchmarks](./get-testing-benchmarks).
:::

</ApiEndpointLayout>
