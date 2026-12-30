import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Style';
import PDFEmbed from './PDFEmbed';
import { cleanId, isSafeUrl } from './utils/sanitize';

const getProps = el => {
	try {
		return JSON.parse(el.dataset.props) || {};
	} catch (e) {
		return {};
	}
};

document.addEventListener('DOMContentLoaded', () => {
	const allPDFEmbed = document.querySelectorAll('.wp-block-peb-pdf-embed');

	allPDFEmbed.forEach(pdfEmbed => {
		const { attributes, pebAPIKey, globalViewerOptions } = getProps(pdfEmbed);
		const { cId, file } = attributes || {};
		const safeCId = cleanId(cId);

		pebAPIKey && isSafeUrl(file?.url) && createRoot(pdfEmbed).render(
			<div id={`pebPDFEmbed_${safeCId}`}>
				<Style {...{ attributes, clientId: safeCId }} />
				<PDFEmbed {...{ attributes, clientId: safeCId, pebAPIKey, globalViewerOptions }} />
			</div>
		);


		pdfEmbed?.removeAttribute('data-props');
	});
});