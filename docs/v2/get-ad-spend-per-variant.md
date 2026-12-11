---
sidebar_position: 45
hide_table_of_contents: true
hide_title: true
---
import ApiEndpointLayout from '@site/src/components/ApiEndpointLayout';

<ApiEndpointLayout
  title="Get Ad Spend Per Variant"
  method="POST"
  endpoint="/v2/project/{project_key}/experiment/{test_id}/ad-spend"
  description="Cost per conversion for each variant of an experiment, from an ad platform's campaign report or from the project's connected Google Ads and Meta accounts. Read-only: nothing is stored."
  playgroundUrl="https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/YOUR_EXPERIMENT_ID/ad-spend"
  defaultHeaders={{Authorization: 'Bearer YOUR_GENERATED_API_KEY', 'Content-Type': 'application/json'}}
  defaultBody={{report_csv: 'Campaign,Cost,Clicks\nBrand search,420.00,1200\n',start_date: '2026-11-01',end_date: '2026-11-14'}}
>

## Path parameters

| Parameter | Type | Description |
|---|---|---|
| `project_key` | string | Your project key (the `key=` value in the Mida script tag). |
| `test_id` | integer | The numeric experiment ID. |

## Request body

| Parameter | Type | Required | Description |
|---|---|---|---|
| `report_csv` | string | No | The campaign-level report's CSV text, as downloaded from Google Ads, Microsoft Ads, Meta Ads Manager or LinkedIn. It needs a campaign column and a cost column. Leave it out to read spend from the project's connected ad accounts. |
| `goal_profile_id` | string | No | The goal to count conversions on. Defaults to the experiment's primary goal. |
| `start_date` | string | No | First day to count, `YYYY-MM-DD`. Use the report's first day. |
| `end_date` | string | No | Last day to count, `YYYY-MM-DD`. Use the report's last day. |

## Example

```bash
curl -X POST "https://api-{region}.mida.so/v2/project/YOUR_PROJECT_KEY/experiment/1234/ad-spend" \
  -H "Authorization: Bearer YOUR_GENERATED_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"report_csv":"Campaign,Cost,Clicks\nBrand search,420.00,1200\n","start_date":"2026-11-01","end_date":"2026-11-14"}'
```

## Success response

```json
{
  "success": true,
  "test_id": 1234,
  "test_name": "Landing page headline",
  "goal": "Sign up",
  "test_dates": {
    "start": "2026-11-01",
    "end": "2026-11-14"
  },
  "spend_source": "uploaded report",
  "report": {
    "platform": "Google Ads",
    "currency": "USD",
    "date_range": null,
    "campaigns": 1,
    "total_spend": 420
  },
  "paid_visitors_matched": 1000,
  "total_test_visitors": 2400,
  "by_variant": [
    {
      "variant": "Control",
      "variant_id": "Control",
      "is_control": true,
      "paid_visitors": 500,
      "conversions": 20,
      "cost": 175,
      "cost_per_conversion": 8.75,
      "conversion_rate": 4
    },
    {
      "variant": "Variant 1",
      "variant_id": "Variant 1",
      "is_control": false,
      "paid_visitors": 500,
      "conversions": 25,
      "cost": 175,
      "cost_per_conversion": 7,
      "conversion_rate": 5
    }
  ],
  "campaigns": [
    {
      "campaign": "Brand search",
      "matched_by": [
        "utm_campaign=brand-search"
      ],
      "campaign_spend": 420,
      "campaign_clicks": 1200,
      "cpc": 0.35,
      "test_visitors": 1000,
      "share_of_clicks_that_reached_test": 83.3,
      "variants": [
        {
          "variant": "Control",
          "visitors": 500,
          "conversions": 20,
          "conversion_rate": 4,
          "cost": 175,
          "cost_per_conversion": 8.75
        },
        {
          "variant": "Variant 1",
          "visitors": 500,
          "conversions": 25,
          "conversion_rate": 5,
          "cost": 175,
          "cost_per_conversion": 7
        }
      ]
    }
  ],
  "report_campaigns_with_no_test_visitors": [],
  "test_tags_not_in_report": [],
  "notes": []
}
```

## How spend is matched

Each campaign in the report is matched to the experiment's visitors by `utm_campaign` (the same name, slug or campaign ID). A variant's cost is its visitors from that campaign times the campaign's cost per click.

Check what did not match before you quote a number:

| Field | Meaning |
|---|---|
| `report_campaigns_with_no_test_visitors` | Campaigns in the report that sent nobody into the experiment |
| `test_tags_not_in_report` | `utm_campaign` values seen in the experiment that the report does not cover |
| `notes` | Plain-word cautions, for example when the report's dates and the experiment's dates do not overlap |

## Errors

| Status | Meaning |
|---|---|
| `400` | Invalid `test_id`, a date not in `YYYY-MM-DD`, a report with no campaign and cost columns, or no report and no connected ad account. The message says which |
| `401` | Missing or wrong API key |
| `404` | Experiment not found |

</ApiEndpointLayout>
