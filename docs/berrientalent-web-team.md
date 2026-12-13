# Letting the Todd Center kiosk show berrientalent.org

The Todd Center kiosk (https://jmbenak71.github.io/todd-center-kiosk/) opens berrientalent.org when someone touches the Berrien Talent Collaborative box on its start screen.

Right now the kiosk builds each page from the site's WordPress content feed (`/wp-json/wp/v2/...`). That works, but it can't show the page header, banner and footer exactly as the site does. To show the real pages, the site needs to send one extra response header so the kiosk's browser is allowed to read them:

```
Access-Control-Allow-Origin: https://jmbenak71.github.io
```

This header only lets that one site read the public pages, which anyone can already see. It doesn't allow changes, logins or anything else. The WordPress content feed already sends this same header for the kiosk.

## How to add it (WordPress on Pantheon)

Pick one of these:

**Option A: a must-use plugin (recommended).** It keeps working when the theme is updated. Add a file `wp-content/mu-plugins/kiosk-cors.php` with:

```php
<?php
/**
 * Plugin Name: Todd Center kiosk access
 * Description: Lets the Todd Center kiosk (jmbenak71.github.io) show this site's public pages.
 */
add_action( 'send_headers', function () {
	if ( ! is_admin() ) {
		header( 'Access-Control-Allow-Origin: https://jmbenak71.github.io' );
	}
} );
```

**Option B: the theme.** Add the same `add_action( ... );` block to the end of `wp-content/themes/btc-theme/functions.php`.

Then:

1. Deploy it to Dev, Test and Live the usual way. On Pantheon that means committing the file in Dev, then deploying it to Test and Live.
2. Clear the site's cache on Live: Pantheon dashboard → Live → **Clear Caches**. Pages that are already cached don't have the header until they're cached again.

## Checking it

```
curl -sI https://berrientalent.org/ | grep -i access-control
```

It should print `Access-Control-Allow-Origin: https://jmbenak71.github.io`. Nothing has to change on the kiosk. The kiosk switches to the full pages the next time someone opens the site there.
