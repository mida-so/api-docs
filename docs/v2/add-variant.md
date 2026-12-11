---
sidebar_position: 41
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Add Variant"
  method="POST"
  endpoint="/v2/project/{project_key}/experiment/{test_id}/variant/add"
  description="Add one more variant to an existing experiment and keep the ones already on it. The name is assigned for you as the next Variant N."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/YOUR_EXPERIMENT_ID/variant/add"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY', 'Content-Type': 'application/json'}}
  defaultBody={{nickname: 'Create free account',customCSS: '.hero-cta { background: #1a56db; }'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |
| `test_id` | integer | The numeric experiment ID. |

## Request body

| Parameter | Type | Required | Description |
|---|---|---|---|
| `nickname` | string | No | A label for the new variant, shown in the dashboard and in reports. |
| `data` | array | No | Ordered page changes, in the same shape as `variants[].data` on [Create Experiment](./create-experiment). |
| `customJS` | string | No | JavaScript that runs for this variant. |
| `customCSS` | string | No | CSS applied for this variant. |
| `customHTML` | string | No | HTML injected for this variant. |

Send at least one of `data`, `customJS`, `customCSS` or `customHTML`. A variant that changes nothing is refused.

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/1234/variant/add" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"nickname":"Create free account","customCSS":".hero-cta { background: #1a56db; }"}'
```

## Success response

```json
{
  "success": true,
  "test_id": 1234,
  "variant_count": 3,
  "added": "Variant 2",
  "nickname": "Create free account"
}
```

## On a live experiment

The change reaches visitors at once. The response then carries a `warning`: the new variant starts from zero visitors while the others already have history, so their rates no longer cover the same period.

Why not [Update Experiment](./update-experiment)? Sending `variants` there replaces the whole list. This endpoint touches one variant and leaves the rest alone.

## Errors

| Status | Meaning |
|---|---|
| `400` | Invalid `test_id`, a variant that changes nothing, a concluded experiment, or an experiment whose variants span several pages. The message says which |
| `401` | Missing or wrong API key |
| `403` | The caller is a Viewer, or the plan's variant limit is reached (`code: "variant_limit"`) |
| `404` | Experiment not found |

:::tip Related
See also [Update Variant](./update-variant) and [Remove Variant](./remove-variant).
:::

</ApiEndpointLayout>
