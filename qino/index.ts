import { initQino } from "@qino/cms";

export default initQino({
  contentFolder: "src/content",
  mediaFolder: "public",
  cloud: {
    publish: {
      mode: "commit_to_default_branch",
      reviewBeforePublish: { bypassIfAdmin: true },
    },
  },
});
