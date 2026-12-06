// Live mode switch for weaselwonder.com.
// true  = the home page sends visitors to the one-screen "Live now on SubIn" page (/livemode/).
// false = the normal site (unchanged).
// Add ?site to any URL to see the normal site while live mode is on.
window.WW_LIVE_MODE = false;

(function () {
  if (!window.WW_LIVE_MODE) return;
  if (/[?&]site(=|&|$)/.test(location.search)) return;
  location.replace("/livemode/");
})();
