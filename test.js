const { Platform } = require('@expo/eas-build-job');
const { resolveWorkflowAsync } = require('eas-cli/build/project/workflow.js');
const { resolveVcsClient } = require('eas-cli/build/vcs');

async function run() {
  await resolveWorkflowAsync(__dirname, Platform.IOS, resolveVcsClient());
}

run();
