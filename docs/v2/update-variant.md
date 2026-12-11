---
sidebar_position: 42
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Update Variant"
  method="POST"
  endpoint="/v2/project/{project_key}/experiment/{test_id}/variant/update"
  description="Change one variant on an existing experiment: its code, its saved page changes or its nickname. Only the fields you send change. Every other variant is left as it is."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/YOUR_EXPERIMENT_ID/variant/update"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY', 'Content-Type': 'application/json'}}
  defaultBody={{variant_name: 'Variant 1',customCSS: '.hero-cta { background: #1a56db; color: #ffffff; }'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |
| `test_id` | integer | The numeric experiment ID. |

## Request body

| Parameter | Type | Required | Description |
|---|---|---|---|
| `variant_name` | string | Yes | Which variant, as named on the experiment, for example `Variant 1`. Control cannot be edited: it is the original page. |
| `customJS` | string | No | Replacement JavaScript. Send the complete script, not a patch. |
| `customCSS` | string | No | Replacement CSS. |
| `customHTML` | string | No | Replacement HTML. |
| `nickname` | string | No | A new label for the variant. |
| `edit_changes` | array | No | Repairs to page changes already saved on the variant. See below. |

## Entries in edit_changes

Each entry finds a saved change by the selector it targets today and overwrites only the fields you send.

| Field | Type | Required | Description |
|---|---|---|---|
| `from` | string | Yes | The selector the change targets now, exactly as stored. Read it from [Get Experiment Details](./get-experiment-details) first. |
| `target` | string | No | The replacement selector. |
| `style` | string | No | Replacement inline style, for example `background-color:#1a56db;`. |
| `innerText` | string | No | Replacement text. |
| `innerHTML` | string | No | Replacement inner HTML. |
| `outerHTML` | string | No | Replacement outer HTML. |
| `href` | string | No | Replacement link destination. |
| `src` | string | No | Replacement image or media source. |

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/1234/variant/update" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"variant_name":"Variant 1","customCSS":".hero-cta { background: #1a56db; color: #ffffff; }"}'
```

## Success response

```json
{
  "success": true,
  "test_id": 1234,
  "variant_count": 2,
  "changed": {
    "variant": "Variant 1",
    "fields": [
      "customCSS"
    ]
  }
}
```

On a live experiment, or one serving a winner, the edit reaches visitors at once.

## Errors

| Status | Meaning |
|---|---|
| `400` | Invalid `test_id`, a variant name that does not exist, or nothing to change. The message says which |
| `401` | Missing or wrong API key |
| `403` | The caller is a Viewer and may not make changes |
| `404` | Experiment not found |

:::tip Related
See also [Add Variant](./add-variant) and [Remove Variant](./remove-variant).
:::

</ApiEndpointLayout>
