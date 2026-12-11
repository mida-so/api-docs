---
sidebar_position: 38
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Conclude Experiment"
  method="POST"
  endpoint="/v2/project/{project_key}/experiment/{test_id}/complete"
  description="End an experiment, the same as End test in the dashboard. Marks it concluded, stamps the completion date and can save the conclusion write-up in the same call."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/YOUR_EXPERIMENT_ID/complete"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY', 'Content-Type': 'application/json'}}
  defaultBody={{conclusion: 'Variant 1 lifted sign-ups. Rolling it out.'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |
| `test_id` | integer | The numeric experiment ID. |

## Request body

| Parameter | Type | Required | Description |
|---|---|---|---|
| `conclusion` | string | No | The conclusion write-up, plain text, up to 20,000 characters. Leave it out to keep the note already saved. Send an empty string to clear it. |

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/1234/complete" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"conclusion":"Variant 1 lifted sign-ups. Rolling it out."}'
```

## Success response

```json
{
  "success": true,
  "test_id": 1234,
  "status": 1,
  "is_completed": true,
  "already_completed": false,
  "completed_date": "2026-11-20T09:14:02.000Z",
  "conclusion": "Variant 1 lifted sign-ups. Rolling it out.",
  "is_serving": false,
  "message": "Experiment concluded. Variants are no longer delivered and reporting is pinned to completed_date."
}
```

## What concluding does

- Visitors stop seeing the variants, even when `status` is still `1`.
- Reporting is pinned to `completed_date`, so later conversions are not counted.
- If the experiment is serving a winner (`is_serving` is `true`), the winner keeps being served. Concluding only ends the measurement.
- Calling it again does not move `completed_date`. `already_completed` is `true` on a repeat call.

:::caution Order matters
[Update Experiment Status](./update-experiment-status) resets the concluded flag. Set the status first and conclude last.
:::

## Errors

| Status | Meaning |
|---|---|
| `400` | Invalid `test_id` |
| `401` | Missing or wrong API key |
| `403` | The caller may not launch, end or reopen experiments. The body carries `code: "approval_required"` |
| `404` | Experiment not found |
| `409` | The experiment is a draft. A draft has not run and cannot be concluded |

:::tip Related
To change only the write-up, use [Update Experiment Conclusion](./update-experiment-conclusion). To undo, use [Reopen Experiment](./reopen-experiment).
:::

</ApiEndpointLayout>
