import { AtomRouter } from "./lib/atom-router.js";
import details from "./pages/details.js";
import home from "./pages/home.js";
import add from "./pages/add.js";

const router = new AtomRouter({ rootId: "root", debug: false });

router.add([
  { url: "/", handler: home },
  { url: "/details", handler: details },
  { url: "/add", handler: add },
]);

export default router;
