// @ts-nocheck

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * @param {string} id
 * @param {string} method
 */
const toSidebarLabel = (id) =>
  id
    .split('/')
    .pop()
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

/**
 * @param {string} id
 * @param {string} method
 */
const apiDoc = (id, method) => ({
  type: 'doc',
  id,
  label: toSidebarLabel(id),
  className: `sidebar-method sidebar-method--${method.toLowerCase()}`,
});

/**
 * Creating a sidebar enables you to:
 * - create an ordered group of docs
 * - render a sidebar for each doc of that group
 * - provide next/previous navigation
 *
 * The sidebars can be generated from the filesystem, or explicitly defined here.
 *
 * Create as many sidebars as you want.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  tutorialSidebar: [
    // ── Primary: REST API ──────────────────────────────────────────────────────
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'intro',
        'quickstart',
      ],
    },
    {
      type: 'category',
      label: 'Agent Registration',
      items: [
        apiDoc('v2/register-agent-account', 'POST'),
        apiDoc('v2/claim-agent-account', 'POST'),
      ],
    },
    {
      type: 'category',
      label: 'Projects',
      items: [
        apiDoc('v2/list-projects', 'GET'),
        apiDoc('v2/list-projects-by-api-key', 'GET'),
        apiDoc('v2/get-project-details', 'GET'),
        apiDoc('v2/get-project-configuration', 'GET'),
        apiDoc('v2/update-project-configuration', 'PATCH'),
        apiDoc('v2/get-global-custom-code', 'GET'),
        apiDoc('v2/get-install-snippet', 'GET'),
        apiDoc('v2/get-install-health', 'GET'),
        apiDoc('v2/update-global-custom-code', 'PATCH'),
        apiDoc('v2/create-project', 'POST'),
        apiDoc('v2/update-project', 'PATCH'),
        apiDoc('v2/delete-project', 'DEL'),
        apiDoc('v2/search-help-articles', 'GET'),
      ],
    },
    {
      type: 'category',
      label: 'Experiments',
      items: [
        apiDoc('v2/create-experiment', 'POST'),
        apiDoc('v2/list-experiments', 'GET'),
        apiDoc('v2/get-experiment-details', 'GET'),
        apiDoc('v2/get-experiment-distribution', 'GET'),
        apiDoc('v2/get-experiment-result', 'GET'),
        apiDoc('v2/get-experiment-timeseries', 'GET'),
        apiDoc('v2/get-experiment-metrics', 'GET'),
        apiDoc('v2/get-experiment-vitals', 'GET'),
        apiDoc('v2/get-ad-spend-per-variant', 'POST'),
        apiDoc('v2/serve-experiment-winner', 'POST'),
        apiDoc('v2/update-serving-rollout', 'PATCH'),
        apiDoc('v2/stop-experiment-serving', 'POST'),
        apiDoc('v2/get-experiment-share-link', 'GET'),
        apiDoc('v2/get-experiment-preview-urls', 'GET'),
        apiDoc('v2/get-pre-publish-check', 'GET'),
        apiDoc('v2/list-active-tests', 'POST'),
        apiDoc('v2/get-conversion-trends', 'POST'),
        apiDoc('v2/list-test-learnings', 'POST'),
        apiDoc('v2/inspect-page', 'POST'),
        apiDoc('v2/get-experiment-discussion', 'GET'),
        apiDoc('v2/add-experiment-comment', 'POST'),
        apiDoc('v2/delete-experiment-comment', 'DEL'),
        apiDoc('v2/update-experiment', 'PATCH'),
        apiDoc('v2/update-experiment-status', 'PATCH'),
        apiDoc('v2/add-variant', 'POST'),
        apiDoc('v2/update-variant', 'POST'),
        apiDoc('v2/remove-variant', 'POST'),
        apiDoc('v2/conclude-experiment', 'POST'),
        apiDoc('v2/update-experiment-conclusion', 'PATCH'),
        apiDoc('v2/reopen-experiment', 'POST'),
        apiDoc('v2/delete-experiment', 'DEL'),
      ],
    },
    {
      type: 'category',
      label: 'Benchmarks',
      items: [
        apiDoc('v2/get-testing-benchmarks', 'GET'),
        apiDoc('v2/get-my-testing-history', 'GET'),
        apiDoc('v2/find-similar-tests', 'GET'),
      ],
    },
    {
      type: 'category',
      label: 'Hypotheses',
      items: [
        apiDoc('v2/list-hypotheses', 'GET'),
        apiDoc('v2/get-hypothesis-details', 'GET'),
        apiDoc('v2/create-hypothesis', 'POST'),
        apiDoc('v2/update-hypothesis', 'PATCH'),
        apiDoc('v2/delete-hypothesis', 'DEL'),
        apiDoc('v2/link-hypothesis-to-experiment', 'POST'),
      ],
    },
    {
      type: 'category',
      label: 'Surveys',
      items: [
        apiDoc('v2/list-surveys', 'GET'),
        apiDoc('v2/get-survey-details', 'GET'),
        apiDoc('v2/create-survey', 'POST'),
        apiDoc('v2/update-survey', 'PATCH'),
        apiDoc('v2/update-survey-status', 'PATCH'),
        apiDoc('v2/delete-survey', 'DEL'),
        apiDoc('v2/get-survey-results', 'GET'),
        apiDoc('v2/get-survey-responses', 'GET'),
      ],
    },
    {
      type: 'category',
      label: 'Account',
      items: [
        apiDoc('v2/list-team-members', 'GET'),
        apiDoc('v2/get-my-access', 'GET'),
      ],
    },
    {
      type: 'category',
      label: 'Personalization',
      items: [
        apiDoc('v2/list-personalization-campaigns', 'GET'),
        apiDoc('v2/get-personalization-campaign', 'GET'),
        apiDoc('v2/create-personalization-campaign', 'POST'),
        apiDoc('v2/add-personalization-accounts', 'POST'),
        apiDoc('v2/set-personalization-goal', 'PATCH'),
        apiDoc('v2/personalization-suggested-pages', 'GET'),
        apiDoc('v2/list-saved-target-accounts', 'GET'),
      ],
    },
    {
      type: 'category',
      label: 'Exclusion Groups',
      items: [
        apiDoc('v2/list-exclusion-groups', 'GET'),
        apiDoc('v2/create-exclusion-group', 'POST'),
        apiDoc('v2/update-exclusion-group', 'PATCH'),
        apiDoc('v2/delete-exclusion-group', 'DEL'),
      ],
    },
    {
      type: 'category',
      label: 'Events',
      items: [
        apiDoc('v2/list-events', 'GET'),
        apiDoc('v2/create-event', 'POST'),
        apiDoc('v2/get-event-details', 'GET'),
        apiDoc('v2/update-event', 'PATCH'),
        apiDoc('v2/delete-event', 'DEL'),
      ],
    },
    {
      type: 'category',
      label: 'Goals',
      items: [
        apiDoc('v2/list-goals', 'GET'),
        apiDoc('v2/create-goal', 'POST'),
        apiDoc('v2/get-goal-details', 'GET'),
        apiDoc('v2/update-goal', 'PATCH'),
        apiDoc('v2/delete-goal', 'DEL'),
      ],
    },
    // ── Secondary: other integrations ─────────────────────────────────────────
    {
      type: 'html',
      value: '<hr style="margin: 12px 0; border-color: var(--ifm-toc-border-color);" />',
    },
    {
      type: 'category',
      label: 'Server-side SDKs',
      collapsed: true,
      items: [
        'server-side/overview',
        'server-side/quickstart',
        'server-side/sdks',
      ],
    },
    {
      type: 'doc',
      id: 'mcp-integration',
      label: 'MCP Integration',
    },
  ],
};

export default sidebars;
