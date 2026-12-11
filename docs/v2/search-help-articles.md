---
sidebar_position: 5
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Search Help Articles"
  method="GET"
  endpoint="/v2/project/{project_key}/help-articles"
  description="Search Mida's Help Center and get the matching published articles, each with its link. Use it for how-to questions about the product. This is not a search of the API reference."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/help-articles"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | Yes | A few keywords, up to 300 characters, for example `shopify purchase tracking`. This is a keyword search, so use the words an article would use. |
| `limit` | integer | No | How many articles to return, 1 to 5. Default 3. |

## Example

```bash
curl "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/help-articles?query=anti-flicker%20snippet&limit=1" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY"
```

## Success response

```json
{
  "success": true,
  "available": true,
  "query": "anti-flicker snippet",
  "results": [
    {
      "title": "What is anti-flickering script?",
      "url": "https://help.mida.so/en/articles/13333868-what-is-anti-flickering-script",
      "excerpt": "The anti-flickering script stops visitors from briefly seeing the original page before your test variant appears."
    }
  ]
}
```

The example `excerpt` is shortened: the real one carries the article's text.

| Field | Type | Description |
|---|---|---|
| `available` | boolean | `false` when the article index could not be read. An empty `results` then says nothing about whether an article exists |
| `results[].title` | string | The article's title |
| `results[].url` | string | The article's public link |
| `results[].excerpt` | string | The article's text |

Help articles are the same for every project. The project key only authenticates the call.

## Errors

| Status | Meaning |
|---|---|
| `400` | `query` is missing or longer than 300 characters |
| `401` | Missing or wrong API key |
| `404` | Project not found |

</ApiEndpointLayout>
