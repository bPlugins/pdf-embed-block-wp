import SizedContainer from './Modes/SizedContainer';
import InLine from './Modes/InLine';
import { getEmbedMode } from './utils/getEmbedMode';

const PDFEmbed = ({ attributes, clientId, pebAPIKey, globalViewerOptions }) => {
	const embedMode = getEmbedMode(attributes.config);

	return <div className='pebPDFEmbed'>
		{'SIZED_CONTAINER' === embedMode && <SizedContainer {...{attributes, clientId, pebAPIKey, globalViewerOptions}}  />}
		{'IN_LINE' === embedMode && <InLine {...{attributes, clientId, pebAPIKey, globalViewerOptions}} />}
	</div>;
}

export default PDFEmbed;