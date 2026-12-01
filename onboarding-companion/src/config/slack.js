// src/config/slack.js
// Fabric Slack workspace, e.g. 'https://fabric-group.slack.com'.
// Leave empty to hide every Slack link/button in the app.
export const SLACK_WORKSPACE_URL = '';

// Channel ID for #artificial-intelligence (Slack: right-click channel → Copy link).
export const SLACK_AI_CHANNEL_ID = '';

export const slackProfileUrl = (handle) =>
    SLACK_WORKSPACE_URL && handle ? `${SLACK_WORKSPACE_URL}/team/${handle}` : null;

export const slackAIChannelUrl = SLACK_WORKSPACE_URL && SLACK_AI_CHANNEL_ID
    ? `${SLACK_WORKSPACE_URL}/archives/${SLACK_AI_CHANNEL_ID}`
    : null;
