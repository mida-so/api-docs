---
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Inspect Page"
  method="POST"
  endpoint="/v2/project/{project_key}/inspect-page"
  description="Render a page of your project's own site and find real elements on it, with a selector you can put straight into variant code. Search by CSS selector, by visible text, or both. The Mida tag is blocked while the page renders, so you always see the original page. It changes nothing."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/inspect-page"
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
| `url` | string | **Required.** Full URL of a page on the project's verified site, including `https://`. |
| `selector` | string | CSS selector to match, e.g. `.pricing-card h2`. |
| `contains_text` | string | Visible text to find. Combine with `selector` to search only inside part of the page. |

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/inspect-page" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "url": "https://www.example.com/pricing", "contains_text": "Start free trial" }'
```

## Success response

```json
{
  "success": true,
  "url": "https://www.example.com/pricing",
  "final_url": "https://www.example.com/pricing",
  "total": 1,
  "elements": [
    {
      "tag": "a",
      "classes": ["button", "cta-primary"],
      "suggested_selector": "a.button.cta-primary",
      "matches_for_suggested": 1,
      "text": "Start free trial",
      "text_from": "text",
      "visible": true,
      "sticky": false,
      "position": { "x": 520, "y": 410, "w": 180, "h": 48 },
      "parent_selector": "div.hero-actions"
    }
  ]
}
```

Check `matches_for_suggested` is `1` before using `suggested_selector`. `visible: false` usually means it is not the element visitors see (for example a mobile menu at desktop width). A URL outside the project's verified site is refused with `400`.

AI clients get the same read as the `inspect_page` tool in the Mida MCP server.

## Errors

| Status | Meaning |
|---|---|
| `400` | A bad argument; the body says which and what not to conclude |
| `401` | Missing or wrong API key |
| `503` | The read failed on our side; try again |

</ApiEndpointLayout>
