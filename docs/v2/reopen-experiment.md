---
sidebar_position: 39
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Reopen Experiment"
  method="POST"
  endpoint="/v2/project/{project_key}/experiment/{test_id}/reopen"
  description="Undo a conclusion. Clears the concluded flag, the completion date and the saved conclusion text, and returns that text so it is not lost."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/YOUR_EXPERIMENT_ID/reopen"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY', 'Content-Type': 'application/json'}}
  defaultBody={{}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |
| `test_id` | integer | The numeric experiment ID. |

## Request body

No body fields are required. Send `{}` or omit the body.

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/1234/reopen" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

## Success response

```json
{
  "success": true,
  "test_id": 1234,
  "status": 1,
  "is_completed": false,
  "previous_conclusion": "Variant 1 lifted sign-ups. Rolling it out.",
  "is_serving": false,
  "message": "Experiment reopened and delivering again. The saved conclusion was cleared."
}
```

## What reopening does

- An experiment whose `status` is `1` starts delivering to visitors again at once.
- An experiment with any other status stays stopped until you set it live with [Update Experiment Status](./update-experiment-status).
- The saved conclusion is cleared. Keep `previous_conclusion` if you want to save it again later.

## Errors

| Status | Meaning |
|---|---|
| `400` | Invalid `test_id` |
| `401` | Missing or wrong API key |
| `403` | The caller may not reopen experiments (`code: "approval_required"`), the plan's limit on live experiments is reached, or a free plan is reopening an experiment concluded more than 60 days ago (`code: "FREE_PLAN_DATA_RETENTION"`) |
| `404` | Experiment not found |
| `409` | The experiment is not concluded |

:::tip Related
To end it again, use [Conclude Experiment](./conclude-experiment).
:::

</ApiEndpointLayout>
