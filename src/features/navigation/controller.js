(function () {
	function createNavigationController({ dom, state, getRoleLabel, onChange }) {
		function setActiveRole(roleKey) {
			state.currentRole = roleKey;
			dom.currentRoleName.textContent = getRoleLabel(roleKey);
			dom.roleOptions.forEach((option) => option.classList.toggle('active', option.dataset.role === roleKey));
			dom.roleMenu.classList.remove('show');
			onChange();
		}

		function setActivePage(pageKey) {
			state.currentPage = pageKey;
			dom.navItems.forEach((item) => item.classList.toggle('active', item.dataset.page === pageKey));
			onChange();
		}

		function bindEvents() {
			dom.roleBtn?.addEventListener('click', (event) => {
				event.stopPropagation();
				dom.roleMenu.classList.toggle('show');
			});

			dom.roleOptions.forEach((option) => option.addEventListener('click', (event) => {
				event.stopPropagation();
				setActiveRole(option.dataset.role);
			}));

			dom.navItems.forEach((item) => item.addEventListener('click', (event) => {
				event.preventDefault();
				setActivePage(item.dataset.page);
			}));

			document.addEventListener('click', (event) => {
				if (dom.roleMenu?.classList.contains('show') && !event.target.closest('.sidebar-role-selector')) {
					dom.roleMenu.classList.remove('show');
				}
			});
		}

		function init() {
			bindEvents();
			setActiveRole(state.currentRole);
			setActivePage(state.currentPage);
		}

		return {
			init,
			setActiveRole,
			setActivePage
		};
	}

	window.NavigationController = { createNavigationController };
})();