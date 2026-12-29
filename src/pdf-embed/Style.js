import { getEmbedMode } from './utils/getEmbedMode';
import { cleanAlignment, cleanId as getCleanId, cleanSize } from './utils/sanitize';

const Style = ({ attributes, clientId }) => {
	const { width, height, config } = attributes || {};
	const alignment = cleanAlignment(attributes?.alignment);
	const embedMode = getEmbedMode(config);

	const cleanId = getCleanId(clientId);
	const pdfEmbedSl = `#pebPDFEmbed_${cleanId} .pebPDFEmbed, #pebPDFEmbed-${cleanId} .pebPDFEmbed, .pebPDFEmbed`;
	const sizedContainerSl = `${pdfEmbedSl} .pebSizedContainer, .pebSizedContainer`;
	const areaIdSl = `#pebPDFArea_${cleanId}, #pebPDFArea-${cleanId}`;
	const inLineSl = `${pdfEmbedSl} .pebInLine, .pebInLine`;

	const finalHeight = cleanSize(height, '469px');
	const finalWidth = cleanSize(width, '100%');

	const alignMargin = alignment === 'center' ? '0 auto !important' : alignment === 'right' ? '0 0 0 auto !important' : '0 auto 0 0 !important';
	const alignFlexItems = alignment === 'center' ? 'center' : alignment === 'right' ? 'flex-end' : 'flex-start';

	const isSizedContainer = embedMode === 'SIZED_CONTAINER';

	return <style dangerouslySetInnerHTML={{
		__html: `
		
			${pdfEmbedSl}{
				display: flex !important;
				flex-direction: column !important;
				align-items: ${alignFlexItems} !important;
				text-align: ${alignment};
				padding: 0;
				margin: 0;
				${isSizedContainer ? `min-height: ${finalHeight};` : 'min-height: auto;'}
				width: 100%;
				border: 1px solid #dadada;
				border-radius: 0;
			}

			${sizedContainerSl}${isSizedContainer ? `, ${areaIdSl}` : ''}{
				width: ${finalWidth};
				height: ${finalHeight};
				min-height: ${finalHeight};
				margin: ${alignMargin};
			}

			${inLineSl}${!isSizedContainer && embedMode === 'IN_LINE' ? `, ${areaIdSl}` : ''}{
				width: ${finalWidth};
				height: auto;
				min-height: auto;
				margin: ${alignMargin};
			}

	`}} />;
}
export default Style;