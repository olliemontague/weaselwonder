// Live mode switch for weaselwonder.com.
// "auto" = follows SubIn Studio: Go live there -> subin.live -> signed hook to /api/subin-hook -> /api/subin-live says live,
//          and the home page sends visitors to the one-screen "Live now on SubIn" page (/livemode/). End stream -> normal site.
// true   = always live mode (manual override). false = never (the normal site).
// Add ?site to any URL to see the normal site while live mode is on.
window.WW_LIVE_MODE = "auto";

(function () {
  if (/[?&]site(=|&|$)/.test(location.search)) return;
  if (window.WW_LIVE_MODE === true) { location.replace("/livemode/"); return; }
  if (window.WW_LIVE_MODE !== "auto") return;
  try {
    fetch("/api/subin-live", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (s) { if (s && s.live) location.replace("/livemode/"); })
      .catch(function () {});
  } catch (e) {}
})();
