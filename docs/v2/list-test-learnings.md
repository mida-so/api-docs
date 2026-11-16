---
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="List Test Learnings"
  method="POST"
  endpoint="/v2/project/{project_key}/test-learnings"
  description="Every concluded experiment that has a hypothesis recorded, with its observation, problem, solution, result on the primary goal, confidence reached and written takeaway. Concluded tests with nothing written up are counted and named, not left out. It changes nothing."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/test-learnings"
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
| `limit` | number | How many to return. Default 25. |
| `offset` | number | How many to skip, for paging. |

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/test-learnings" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "limit": 5 }'
```

## Success response

```json
{
  "success": true,
  "total_learnings": 22,
  "category_counts": { "winner": 3, "underpowered": 9, "no_difference": 3, "aborted_regression": 7 },
  "returned": 1,
  "learnings": [
    {
      "test_id": 1234,
      "test_name": "Pricing page redesign",
      "impact": "Positive",
      "category": "underpowered",
      "observation": "...",
      "problem": "...",
      "solution": "...",
      "primary_goal": "Created an account",
      "visitors": 907,
      "impact_on_goal": "12.93%",
      "confidence_achieved": 72.3,
      "confidence_required": 90,
      "winning_variation": "Variant 1",
      "takeaway": "..."
    }
  ],
  "not_written_up_count": 130,
  "not_written_up": [{ "test_id": 1200, "test_name": "Hero CTA", "missing_hypothesis": true, "missing_conclusion": true }]
}
```

`underpowered` means the result leaned positive but did not reach that test's own threshold. Per-variant numbers for concluded tests come from [List Active Tests](./list-active-tests) with `status: "completed"`.

AI clients get the same read as the `list_test_learnings` tool in the Mida MCP server.

## Errors

| Status | Meaning |
|---|---|
| `400` | A bad argument; the body says which and what not to conclude |
| `401` | Missing or wrong API key |
| `503` | The read failed on our side; try again |

</ApiEndpointLayout>
