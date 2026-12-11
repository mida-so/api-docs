---
sidebar_position: 40
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Update Experiment Conclusion"
  method="PATCH"
  endpoint="/v2/project/{project_key}/experiment/{test_id}/conclusion"
  description="Save or clear the conclusion write-up on an experiment without changing whether it is concluded."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/YOUR_EXPERIMENT_ID/conclusion"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY', 'Content-Type': 'application/json'}}
  defaultBody={{conclusion: 'No clear winner after four weeks. Keeping the original.'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |
| `test_id` | integer | The numeric experiment ID. |

## Request body

| Parameter | Type | Required | Description |
|---|---|---|---|
| `conclusion` | string | Yes | The conclusion write-up, plain text, up to 20,000 characters. Send an empty string to clear it. |

## Example

```bash
curl -X PATCH "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/1234/conclusion" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"conclusion":"No clear winner after four weeks. Keeping the original."}'
```

## Success response

```json
{
  "success": true,
  "test_id": 1234,
  "status": 1,
  "is_completed": true,
  "conclusion": "No clear winner after four weeks. Keeping the original.",
  "message": "Conclusion saved."
}
```

The text is saved on running experiments too. `is_completed` tells you whether the experiment has been concluded; this endpoint never changes it.

## Errors

| Status | Meaning |
|---|---|
| `400` | Invalid `test_id`, or `conclusion` is missing |
| `401` | Missing or wrong API key |
| `404` | Experiment not found |

:::tip Related
To end the experiment and save the write-up in one call, use [Conclude Experiment](./conclude-experiment).
:::

</ApiEndpointLayout>
