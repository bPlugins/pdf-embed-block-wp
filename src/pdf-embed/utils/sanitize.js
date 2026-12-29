/**
 * Checks for the saved block values.
 * data-props can also be typed by hand in a Custom HTML block, which never reaches render.php, so the same checks run here.
 * Keep them in step with pdfeb_clean_attributes() in includes/core.php.
 */

// A positive number with a unit. Anything else, zero included, gives the fallback.
export const cleanSize = (value, fallback) => {
	const size = 'string' === typeof value ? value.trim() : '';

	return /^(\d+(\.\d*)?|\.\d+)(px|%|em|rem|vh|vw)$/i.test(size) && parseFloat(size) > 0 ? size : fallback;
};

export const cleanAlignment = value => ['left', 'center', 'right'].includes(value) ? value : 'center';

export const cleanId = value => 'string' === typeof value && /^[A-Za-z0-9_-]{1,64}$/.test(value) ? value.replace(/-/g, '_') : '';

// http, https or an address on this site.
export const isSafeUrl = url => {
	if ('string' !== typeof url || !url.trim()) {
		return false;
	}

	try {
		return ['http:', 'https:'].includes(new URL(url, window.location.href).protocol);
	} catch (e) {
		return false;
	}
};
