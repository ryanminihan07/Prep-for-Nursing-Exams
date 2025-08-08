# Cache Clearing Instructions for Different Computers

## Why Payment Modal Doesn't Work on Some Computers

The payment system works perfectly on some computers but not others due to **browser caching**. When you deploy updates, browsers cache the old JavaScript files and continue using outdated code.

## For Users Having Payment Issues

### Chrome/Edge Browser
1. **Hard Refresh**: Press `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. **Clear Site Data**: 
   - Press F12 to open DevTools
   - Right-click the refresh button → "Empty Cache and Hard Reload"
   - Or go to Settings → Privacy → Clear browsing data → Select "Cached images and files"

### Firefox Browser
1. **Hard Refresh**: Press `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. **Clear Cache**: 
   - Press F12 → Network tab → Click the gear icon → Check "Disable Cache"
   - Or go to Settings → Privacy & Security → Clear Data

### Safari Browser
1. **Hard Refresh**: Press `Cmd+Option+R`
2. **Clear Cache**: 
   - Safari menu → Preferences → Advanced → Check "Show Develop menu"
   - Develop menu → Empty Caches

### Mobile Browsers
1. **Chrome Mobile**: Menu → Settings → Privacy → Clear browsing data
2. **Safari iOS**: Settings → Safari → Clear History and Website Data

## Technical Solution Implemented

I've added automatic cache clearing for the deployed version:

✓ **Cache-Control headers** - Forces browsers not to cache HTML
✓ **Local storage clearing** - Clears cached user data on production
✓ **IntaSend SDK preloading** - Ensures payment script loads correctly
✓ **Service worker cache clearing** - Removes cached JavaScript files

## For Admin/Testing
When testing the payment flow on new devices:
1. Always use **incognito/private browsing** for accurate testing
2. Or clear browser cache before testing
3. Check console logs for "IntaSend SDK ready!" message

The payment modal should now work consistently across all devices after cache clearing.