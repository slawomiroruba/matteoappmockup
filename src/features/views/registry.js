(function () {
	const { dashboards } = window.AppDashboards;
	const { createPlaceholderPage } = window.PlaceholderViews;

	function renderView(roleKey, pageKey) {
		if (pageKey === 'dashboard') {
			return dashboards[roleKey] || createPlaceholderPage(pageKey, roleKey);
		}
		return createPlaceholderPage(pageKey, roleKey);
	}

	window.ViewRegistry = { renderView };
})();