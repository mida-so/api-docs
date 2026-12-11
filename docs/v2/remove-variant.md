---
sidebar_position: 43
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Remove Variant"
  method="POST"
  endpoint="/v2/project/{project_key}/experiment/{test_id}/variant/remove"
  description="Remove one or more variants from an experiment. Control cannot be removed and at least one variant must remain."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/YOUR_EXPERIMENT_ID/variant/remove"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY', 'Content-Type': 'application/json'}}
  defaultBody={{variant_names: ['Variant 2']}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |
| `test_id` | integer | The numeric experiment ID. |

## Request body

| Parameter | Type | Required | Description |
|---|---|---|---|
| `variant_names` | array | Yes | The variants to remove, by name, for example `["Variant 2", "Variant 5"]`. Send every removal in one call. |

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/1234/variant/remove" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"variant_names":["Variant 2"]}'
```

## Success response

```json
{
  "success": true,
  "test_id": 1234,
  "variant_count": 2,
  "removed": [
    "Variant 2"
  ],
  "kept": [
    "Control",
    "Variant 1"
  ]
}
```

## On a live experiment

Visitors already assigned to a removed variant see the original page from then on, and that variant's results stop growing.

To remove every variant, delete the experiment with [Delete Experiment](./delete-experiment) instead.

## Errors

| Status | Meaning |
|---|---|
| `400` | Invalid `test_id`, a variant name that does not exist, an attempt to remove Control, or an attempt to remove the last variant. The message says which |
| `401` | Missing or wrong API key |
| `403` | The caller is a Viewer and may not make changes |
| `404` | Experiment not found |

:::tip Related
See also [Add Variant](./add-variant) and [Update Variant](./update-variant).
:::

</ApiEndpointLayout>
