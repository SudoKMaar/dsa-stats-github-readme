// One list feeds the visible steps on /usage and the HowTo JSON-LD in its
// layout, so the two cannot drift apart.
export const usageSteps = {
  username: {
    name: "Type Your Username",
    text: "Enter your Codolio username in the input area to generate an SVG file that can be embedded in your GitHub README profile. You can customize your svg according to your taste and share it with other with your own link.",
  },
  workflow: {
    name: "Set Up GitHub Actions",
    text: "Follow these steps to set up GitHub Actions to automate the update of your SVG file:",
    directions: [
      {
        name: "Create or Open Your GitHub Repository",
        text: "Navigate to your GitHub account and either create a new repository or open an existing one where you want to set up the workflow.",
      },
      {
        name: "Access the Actions Tab",
        text: `Go to the repository's main page. Click on the "Actions" tab located near the top of the page to access the workflows section.`,
      },
      {
        name: "Set Up a New Workflow",
        text: `Click the "New workflow" button or "Set up a workflow yourself" if you're setting it up manually.`,
      },
      {
        name: "Configure the Workflow File",
        text: "Copy the YAML code provided below and paste it into the editor:",
        // Shown under the copy and download buttons of the workflow file.
        afterCode:
          "Replace 'your codolio username' with your actual Codolio username in the 'curl' command or you can change the entire URL to customize your card.",
      },
      {
        name: "Save and Commit the Workflow File",
        text: `Save the file by naming it 'dsaStats.yml' or any other descriptive name. Click "Start commit" to commit the new workflow file to your repository.`,
      },
      {
        name: "Verify the Workflow",
        text: `Once committed, the workflow should be visible under the "Actions" tab. You can manually trigger the workflow to test it by clicking the "Run workflow" button on the workflow page.`,
      },
      {
        name: "Check for Updates",
        text: "The workflow will now run daily based on the schedule specified in the 'cron' expression (`27 0 * * *` for daily at 00:27 UTC). You can check the status and logs of each workflow run in the \"Actions\" tab to ensure everything is working correctly.",
      },
    ],
  },
  version: {
    name: "Choose Your Version",
    text: "You can choose between two versions of the DSA Stats card: a fixed size version and a variable width version. Here's the code for each:",
    fixed: {
      name: "Fixed Size Version",
      text: "![Dynamic Stats](https://github.com/githubusername/githubusername/blob/dsaStats/dsa-stats.svg)",
    },
    variable: {
      name: "Variable Width Version",
      text: `<img align="center" alt="DSA Stats" width="22px" src="https://github.com/githubusername/githubusername/blob/dsaStats/dsa-stats.svg" />[<img src="https://github.com/githubusername/githubusername/blob/dsaStats/dsa-stats.svg" width="47%">](https://dsastats.vercel.app)`,
    },
  },
};
