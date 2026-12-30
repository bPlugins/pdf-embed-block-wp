// Blocks saved with any other mode are shown as a sized container.
export const getEmbedMode = config => 'IN_LINE' === config?.embedMode ? 'IN_LINE' : 'SIZED_CONTAINER';
