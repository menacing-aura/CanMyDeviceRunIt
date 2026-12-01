// Production moved to https://canmydevicerunit.conake.com. Send visitors of the old
// pages.dev production host there, keeping the path and query. Preview and branch
// hosts (*.canmydevicerunit.pages.dev) are left alone.
if (location.hostname === 'canmydevicerunit.pages.dev') {
  location.replace('https://canmydevicerunit.conake.com' + location.pathname + location.search + location.hash);
}
