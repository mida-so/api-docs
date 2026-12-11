---
sidebar_position: 4
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Get Install Snippet"
  method="GET"
  endpoint="/v2/project/{project_key}/install-snippet"
  description="The exact Mida tag for this project, with the right host for the account's region and the project key already filled in. Paste it as returned."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/install-snippet"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |

## Example

```bash
curl "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/install-snippet" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY"
```

## Success response

```json
{
  "success": true,
  "region": "us",
  "cdn_host": "cdn.mida.so",
  "project_key": "YOUR_PROJECT_KEY",
  "tag": "<script type=\"text/javascript\" async src=\"https://cdn.mida.so/js/optimize.js?key=YOUR_PROJECT_KEY\"></script>",
  "preconnect": {
    "snippet": "<link rel=\"preconnect\" href=\"https://api-us.mida.so\" crossorigin>",
    "when": "Recommended. Place it immediately BEFORE the tag."
  },
  "anti_flicker": {
    "snippet": "<script>/* anti-flicker script */</script>",
    "when": "Optional. Place it immediately BEFORE the tag when the site is client-rendered and brief content flashes are unacceptable."
  },
  "optional_query_params": {
    "cookie=1": "Strict consent mode: experiments show but nothing is tracked until the site signals consent.",
    "ip-mask=2": "Masks visitor IPs to country-level accuracy."
  },
  "placement": [
    "Paste the tag into the head of the page, as high as possible.",
    "Do not defer it and do not load it through a tag manager if avoidable."
  ],
  "server_side": {
    "when": "Server-rendered sites that want zero flicker can integrate an SDK instead of the tag.",
    "sdks": [
      "mida-node",
      "mida-nextjs",
      "mida-php",
      "mida-python"
    ],
    "docs": "https://docs.mida.so/docs/server-side/sdks"
  },
  "verify": [
    "Load a page and confirm the script request goes to cdn.mida.so with this exact project key.",
    "Confirm a settings request follows it."
  ]
}
```

The example is shortened: the real `anti_flicker.snippet` holds the full script, and the guidance strings are longer.

## Why not build the tag yourself

The host differs by region: `cdn-eu.mida.so` for EU accounts and `cdn.mida.so` for the rest. The tag works out its API region from the host it was loaded from. A tag with the wrong host loads without an error and then finds no experiments.

### Response fields

| Field | Type | Description |
|---|---|---|
| `tag` | string | The script tag to paste into the page head |
| `preconnect` | object | A recommended link tag to place just before the tag, and when to use it |
| `anti_flicker` | object | An optional script to place just before the tag, and when to use it |
| `optional_query_params` | object | Query parameters you may add to the tag's URL, such as strict consent mode and IP masking |
| `placement` | array | Where to put the tag |
| `verify` | array | How to confirm the install by hand |
| `server_side` | object | The SDK alternative for server-rendered sites |

## Errors

| Status | Meaning |
|---|---|
| `401` | Missing or wrong API key |
| `404` | Project not found |

:::tip Related
After installing, confirm the tag is sending visitors with [Get Install Health](./get-install-health).
:::

</ApiEndpointLayout>
