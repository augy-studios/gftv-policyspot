// What is liquid glass here: the header, the contents drawer, the menus, the
// toasts and the dialogs. The cards are content, so they stay plain.
// glass-page.js draws it.

import { startGlass } from '/glass-page.js';

startGlass({
    lens: [
        '.site-header',
        '.sidebar',
        { select: '.user-dropdown', under: true },
        '.copy-dropdown',
        '.toast',
        '.modal',
        '.search-modal-box',
    ],
});
