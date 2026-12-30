import {
	gutenbergTabIcon, shortcodeTabIcon, elementorTabIcon,
	docEmbedder, excelEmbedder, excelViewer, flipbookPdfIcon, googleDocsViewer, googleSheets,
	googleSlides, mozilaPDF, nativePdfIcon, pdfIcon, powerpointEmbedder, powerpointViewer, sleekPdfIcon, wordViewer
} from "./icons";
import thumbnail from '../assets/pdf-embed-block.png';

const slug = 'pdf-embed-block';

export const dashboardInfo = (info) => {
	const { version, deleteDataOnUninstall, uninstallNonce, globalViewerOptions, globalOptionsNonce, adminUrl = '' } = info;

	return {
		name: 'PDF Embed Block',
		displayName: 'PDF Embed Block - Embed PDF Files in Posts or Pages',
		description: 'Embedding a PDF through the Gutenberg block editor is now a breeze, thanks to the PDF Embed Block plugin. Tackling the once daunting task of PDF integration is made seamless, allowing you to effortlessly embed your PDF files directly into the block editor, ensuring a smooth and consistent experience across all browsers.',
		slug,
		version,
		deleteDataOnUninstall,
		uninstallNonce,
		globalViewerOptions,
		globalOptionsNonce,
		adminUrl,

		displayOurPlugins: true,
		media: {
			logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
			thumbnail
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: `https://bplugins.com/products/${slug}/`,
			docs: `https://bblockswp.com/docs/${slug}`,
			pricing: `https://bplugins.com/products/${slug}/pricing`,
		},
		freemius: {
			product_id: 21138,
			plan_id: 35270
		},
		action: 'pebGetBlocks',
		startButton: {
			label: 'Start Now',
			url: `${adminUrl}post-new.php?post_type=pdf_embed`
		}
	}
}

export const demoInfo = {
	// allInOneLabel: 'See All Demos',
	// allInOneLink: 'https://audioplayerwp.com/all-demos-in-one-place/',
	demos: [
		{
			"title": "PDF Embed (Default)",
			"url": 'https://bblockswp.com/demo/pdf-embed/',
			"icon": pdfIcon
		},
		{
			"title": "3D Flipbook Viewer",
			"url": 'https://bblockswp.com/demo/3d-flipbook-viewer/',
			"icon": flipbookPdfIcon
		},
		{
			"title": "Sleek PDF Viewer",
			"url": 'https://bblockswp.com/demo/sleek-pdf-viewer/',
			"icon": sleekPdfIcon
		},
		{
			"title": "Native PDF Viewer",
			"url": 'https://bblockswp.com/demo/native-pdf-viewer/',
			"icon": nativePdfIcon
		},
		{
			"title": "Mozilla PDF Viewer",
			"url": 'https://bblockswp.com/demo/mozila-viewer/',
			"icon": mozilaPDF
		},
		{
			"title": "Doc Embedder",
			"url": 'https://bblockswp.com/demo/doc-embedder/',
			"icon": docEmbedder
		},
		{
			"title": "Word Viewer",
			"url": 'https://bblockswp.com/demo/word-viewer/',
			"icon": wordViewer
		},
		{
			"title": "Excel Embedder",
			"url": 'https://bblockswp.com/demo/excel-embedder/',
			"icon": excelEmbedder
		},
		{
			"title": "Excel Viewer",
			"url": 'https://bblockswp.com/demo/excel-viewer/',
			"icon": excelViewer
		},
		{
			"title": "Google Docs Viewer",
			"url": 'https://bblockswp.com/demo/google-docs-viewer/',
			"icon": googleDocsViewer
		},
		{
			"title": "Google Sheets",
			"url": 'https://bblockswp.com/demo/google-sheets/',
			"icon": googleSheets
		},
		{
			"title": "Google Slides",
			"url": 'https://bblockswp.com/demo/google-slides/',
			"icon": googleSlides
		},
		{
			"title": "PowerPoint Embedder",
			"url": 'https://bblockswp.com/demo/powerpoint-embedder/',
			"icon": powerpointEmbedder
		},
		{
			"title": "PowerPoint Viewer",
			"url": 'https://bblockswp.com/demo/powerpoint-viewer/',
			"icon": powerpointViewer
		}

	]
}

/**
 * Plan data for the Pricing and Feature Comparison tabs, bundled so that neither tab requests anything.
 * Copied from https://api.bplugins.com/wp-json/bpl/v1/products/21138 on 29 Dec 2026: update it when a price or a feature changes.
 */
export const productInfo = {
	id: 21138,
	plans: [
		{
			id: 35269,
			name: 'free',
			title: 'Free',
			features: [
				{ title: 'Embed PDFs with Gutenberg Block' },
				{ title: 'Responsive Viewer Width' },
				{ title: 'Custom Viewer Height' },
				{ title: 'Display or Edit File Name' },
				{ title: 'ShortCode to embed PDF anywhere' },
				{ title: 'Cross-Browser Compatible' },
				{ title: 'Lightweight & Easy Setup' }
			]
		},
		{
			id: 35270,
			name: 'pro',
			title: 'Pro',
			pricing: [
				{ licenses: 1, lifetime: 29 },
				{ licenses: 3, lifetime: 79 },
				{ licenses: null, lifetime: 199 }
			],
			features: [
				{ title: 'Embed PDFs with Gutenberg Block' },
				{ title: 'Responsive Viewer Width' },
				{ title: 'Custom Viewer Height' },
				{ title: 'Display or Edit File Name' },
				{ title: 'ShortCode to embed PDF anywhere' },
				{ title: 'Cross-Browser Compatible' },
				{ title: 'Lightweight & Easy Setup' },
				{ title: 'Multiple Document Viewer Types' },
				{ title: 'Show/Hide Download & Print' },
				{ title: 'Padding, Border & Shadow' },
				{ title: 'Modern Viewer Layout Styles' },
				{ title: 'Enhanced Document Display' }
			]
		}
	]
}

export const pricingInfo = {
	pluginId: 21138,
	planId: 35270,
	licenses: [
		1,
		3,
		null
	],
	button: {
		label: 'Buy Now ➜'
	},
	featured: {
		selected: 3,
	}
}

export const welcomeInfo = (adminUrl) => ({
	keywords: ['PDF Embed', 'Gutenberg Block', 'Shortcode', 'Document Viewer', 'Adobe PDF SDK', 'Flipbook Viewer', 'Word/Excel Viewer'],
	keywordsLabel: 'Features',
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: 'Add the PDF Embed Block',
						body: 'Open the block editor on any page or post. Click the <strong>+</strong> icon in the top-left corner or type <strong>/PDF Embed</strong> to insert the block.',
						link: { url: `${adminUrl}post-new.php?post_type=page`, label: 'Open Editor' }
					},
					{
						num: 2,
						title: 'Select PDF File',
						body: 'Click "Upload" to upload a new PDF or "Media Library" to select an existing PDF file from your WordPress media library.'
					},
					{
						num: 3,
						title: 'Configure Options & Publish',
						body: 'Customize viewer height, width, toolbar options, and display modes (Sleek, Flipbook, Native) in the block sidebar. Save and publish your post/page.'
					}
				]
			},
			{
				key: 'shortcode',
				label: 'Shortcode',
				icon: shortcodeTabIcon,
				steps: [
					{
						num: 1,
						title: 'Create a New PDF Embed',
						body: 'Navigate to <strong>PDF Embed -> Add New</strong>. Give it a title, upload your PDF file, and configure options.',
						link: { url: `${adminUrl}post-new.php?post_type=pdf_embed`, label: 'Add New' }
					},
					{
						num: 2,
						title: 'Configure Settings',
						body: 'Select your preferred viewer type, toolbar display settings, full-screen options, and click <strong>Publish</strong>.'
					},
					{
						num: 3,
						title: 'Copy & Paste Shortcode',
						body: 'Copy the generated shortcode (e.g. <code>[pdf_embed id="123"]</code>) from the PDF editing screen or the list, and paste it into any page, post, or widget.'
					}
				]
			},
			{
				key: 'elementor',
				label: 'Elementor',
				icon: elementorTabIcon,
				steps: [
					{
						num: 1,
						title: 'Create a New PDF Embed',
						body: 'Go to <strong>PDF Embed -> Add New</strong>. Enter a title, upload your PDF file, configure options, and click <strong>Publish</strong> to generate a shortcode.',
						link: { url: `${adminUrl}post-new.php?post_type=pdf_embed`, label: 'Add New' }
					},
					{
						num: 2,
						title: 'Open Elementor Editor',
						body: 'Open the Elementor editor on any page or post. Search for the <strong>Shortcode</strong> widget and drag it to your desired layout section.'
					},
					{
						num: 3,
						title: 'Embed Shortcode',
						body: 'Paste the generated shortcode (e.g. <code>[pdf_embed id="123"]</code>) into the Shortcode widget content settings, and then update/publish the page.'
					}
				]
			}
		]
	},
	changelogs: [
		{
			type: 'update',
			version: '1.3.5 - 29 Dec, 2026',
			list: [
				'Security: Block sizes, alignment and PDF links are now checked before they are used.',
				"Privacy: Adobe's viewer script loads only after you save an API key and select a PDF.",
				'Privacy: The dashboard pages no longer load images or data from our servers.',
				'Improved: Smaller block editor script, and Freemius Lite SDK updated to 2.3.5.',
				'Fixed: Block crash on the Widgets screen, and a shortcode error when its ID is missing or its post is empty.',
				'Removed: Promotional banner on the WordPress Dashboard.'
			]
		},
		{
			type: 'new',
			version: '1.3.3 - 08 Aug, 2026',
			list: [
				'Added: Global PDF Viewer Settings Profile to set default Download, Print, and Fullscreen options site-wide.',
				'Added: Dedicated Settings submenu page under PDF Embeds menu in WP Admin.',
				'Improved: Unlocked Download PDF, Print PDF, and Fullscreen Mode options for all free users.'
			]
		},

		{
			type: 'new',
			version: '1.3.2 - 13 Jul, 2026',
			list: [
				'Added: Elementor getting started instructions.'
			]
		},
		{
			type: 'update',
			version: '1.3.1 - 14 June, 2026',
			list: [
				'Updated: Modernized the admin settings dashboard layout.'
			]
		},
		{
			type: 'fix',
			version: '1.3.0 - 03 June, 2026',
			list: [
				"Feature: Added \"Delete Data on Uninstall\" setting in the admin settings dashboard to safely clear custom post data and API keys on plugin deletion.",
				"Updated: Redesigned the shortcode copy-to-clipboard UI column in the print CPT admin table for a better user experience.",
				"Improved: Enhanced block editor canvas compatibility. The PDF viewer now loads and renders correctly inside Gutenberg's isolated editor canvas iframe.",
				"Improved: Unlocked previously locked pro fields in the Gutenberg editor and introduced a clean, non-intrusive notices UI to display premium feature requirements.",
				"Fixed: Resolved block focus loss and selection issues inside Gutenberg by preventing the PDF iframe from stealing focus, ensuring the block settings panel remains open.",
				"Fixed: Resolved the \"DivId is not present in HTML document\" console error caused by character sanitization mismatches with the Adobe PDF Embed SDK."
			]
		}
	],
	changelogsLimit: 3,
	changelogsReadMoreLabel: 'View More Changelogs'
})
