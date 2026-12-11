---
sidebar_position: 6
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="List Projects By API Key"
  method="GET"
  endpoint="/v2/projects"
  description="List the account's projects with only an API key. Use it when you do not have a project key yet: every other endpoint needs one in its path."
  playgroundUrl="https://api-{region}.mida.so/v2/projects"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY'}}
>

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `include_inactive` | boolean | No | Send `true` to include inactive projects. Deleted projects are never returned. Default `false`. |

## Example

```bash
curl "https://api-{region}.mida.so/v2/projects" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY"
```

## Success response

```json
{
  "success": true,
  "company_id": 1001,
  "default_project_key": "YOUR_PROJECT_KEY",
  "count": 1,
  "projects": [
    {
      "project_key": "YOUR_PROJECT_KEY",
      "name": "www.example.com",
      "website_name": "www.example.com",
      "widget_name": "www.example.com",
      "allowed_website": "www.example.com",
      "monthly_average_traffic": 50000,
      "shopify_id": null,
      "status": 1,
      "company_id": 1001,
      "created_at": "2025-12-04T10:05:52.000Z",
      "updated_at": "2026-04-21T08:30:00.000Z"
    }
  ]
}
```

`default_project_key` is the project the API key belongs to. Each entry in `projects` has the same fields as [List Projects](./list-projects).

## Errors

| Status | Meaning |
|---|---|
| `401` | Missing or wrong API key |

:::tip Related
When you already have a project key, [List Projects](./list-projects) returns the same list.
:::

</ApiEndpointLayout>
