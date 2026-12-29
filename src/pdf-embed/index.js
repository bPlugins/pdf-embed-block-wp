import { registerBlockType } from '@wordpress/blocks';

import metadata from './block.json';
import Edit from './Edit';
// Import bpl-tools components one by one: Components/index.js bundles all of them, with a code editor.
import '../../../bpl-tools/Components/style.scss';
import './editor.scss';
import { pdfIcon } from './utils/icons';

registerBlockType(metadata, {
	icon: pdfIcon,
	edit: Edit,
	save: () => null
});