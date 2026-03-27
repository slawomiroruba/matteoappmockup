(function () {
	const { button, dashboardHeader, panel, statCard, statusBadge } = window.SharedUI;

	function renderStatsGrid(items, className = 'stats-grid') {
		return `<div class="${className}">${items.join('')}</div>`;
	}

	const dashboards = {
		admin: [
			dashboardHeader({
				title: 'Dashboard Główny',
				subtitle: 'Przegląd operacyjny i finansowy całej firmy',
				actions: [
					button({ label: 'Raport dzienny', icon: 'fa-solid fa-download', variant: 'outline' }),
					button({ label: 'Nowa akcja', icon: 'fa-solid fa-plus' })
				]
			}),
			renderStatsGrid([
				statCard({ title: 'Aktywne grupy', value: '24', icon: 'fa-solid fa-people-group', iconTone: 'blue', trend: '<i class="fa-solid fa-arrow-trend-up"></i> +3 w tym tyg.', trendTone: 'positive' }),
				statCard({ title: 'Nowe zapytania (7 dni)', value: '18', icon: 'fa-solid fa-paper-plane', iconTone: 'green', trend: '<i class="fa-solid fa-arrow-trend-up"></i> +12% r/r', trendTone: 'positive' }),
				statCard({ title: 'Do zapłaty', value: '45 200 PLN', valueClass: 'text-danger', icon: 'fa-solid fa-money-bill-transfer', iconTone: 'orange', trend: '<i class="fa-solid fa-clock"></i> 5 terminów na dziś', trendTone: 'negative' }),
				statCard({ title: 'Spodziewane wpłaty', value: '128 500 PLN', icon: 'fa-solid fa-piggy-bank', iconTone: 'purple', trend: '<i class="fa-solid fa-minus"></i> stabilnie', trendTone: 'neutral' })
			]),
			`<div class="dashboard-grid">${[
				panel({
					title: 'Najbliższe wyjazdy',
					action: '<button class="panel-action">Zobacz wszystkie</button>',
					body: '<div class="table-container"><table><thead><tr><th>Impreza</th><th>Kierunek</th><th>Termin</th><th>Uczestnicy</th><th>Status</th></tr></thead><tbody><tr><td><strong>Włochy z ks. Janem</strong></td><td>Włochy</td><td>12.04 - 19.04</td><td>45/45</td><td>' + statusBadge('Gotowe', 'success') + '</td></tr><tr><td><strong>Ziemia Święta</strong></td><td>Izrael</td><td>25.04 - 02.05</td><td>42/50</td><td>' + statusBadge('Braki 3 pass.', 'warning') + '</td></tr><tr><td><strong>Santiago</strong></td><td>Hiszpania</td><td>05.05 - 12.05</td><td>20/30</td><td>' + statusBadge('W trakcie', 'info') + '</td></tr></tbody></table></div>'
				}),
				panel({
					title: 'Alerty i decyzje',
					bodyStyle: 'padding-top:0',
					body: '<div class="list-group"><div class="list-item" style="padding-top:1rem"><div class="list-item-icon" style="background: var(--danger-light); color: var(--danger-color)"><i class="fa-solid fa-plane-triangle"></i></div><div class="list-item-content"><div class="list-item-title"><span>Termin redukcji biletów TK</span><span class="text-danger" style="font-size:0.75rem">DZIŚ</span></div><div class="list-item-desc">Grupa ZS-2026-05. Pozostało 8 miejsc do redukcji bezkosztowej.</div></div></div><div class="list-item"><div class="list-item-icon" style="background: var(--warning-light); color: var(--warning-color)"><i class="fa-solid fa-building-columns"></i></div><div class="list-item-content"><div class="list-item-title"><span>Zaliczka Hotel Rzym</span><span class="text-warning" style="font-size:0.75rem">JUTRO</span></div><div class="list-item-desc">Kwota 3 500 EUR. Hotel Casa La Salle.</div></div></div></div>'
				})
			].join('')}</div>`
		].join(''),
		ofertowanie: [
			dashboardHeader({
				title: 'Dział Ofertowania',
				subtitle: 'Zarządzanie zapytaniami, kalkulacje i tworzenie ofert',
				actions: [button({ label: 'Nowe zapytanie / oferta', icon: 'fa-solid fa-plus' })]
			}),
			renderStatsGrid([
				statCard({ title: 'Nowe zapytania', value: '5', icon: 'fa-solid fa-envelope-open-text', iconTone: 'orange' }),
				statCard({ title: 'Oferty w opracowaniu', value: '8', icon: 'fa-solid fa-laptop-file', iconTone: 'blue' }),
				statCard({ title: 'Wysłane', value: '12', icon: 'fa-solid fa-paper-plane', iconTone: 'purple' }),
				statCard({ title: 'Zaakceptowane', value: '4', valueClass: 'text-success', icon: 'fa-solid fa-handshake', iconTone: 'green' })
			]),
			panel({
				title: 'Bieżące zapytania i oferty',
				body: '<div class="table-container"><table><thead><tr><th>Data</th><th>Organizator</th><th>Kierunek</th><th>Szac. grupa</th><th>Status</th><th>Akcje</th></tr></thead><tbody><tr><td>Dzisiaj</td><td><strong>Parafia św. Józefa</strong></td><td>Grecja</td><td>40-45 os.</td><td>' + statusBadge('NOWE', 'warning') + '</td><td>' + button({ label: 'Otwórz', variant: 'outline' }) + '</td></tr><tr><td>Wczoraj</td><td><strong>Liceum Pijarów</strong></td><td>Rzym</td><td>50 os.</td><td>' + statusBadge('W opracowaniu', 'info') + '</td><td>' + button({ label: 'Kalkulator', variant: 'outline' }) + '</td></tr></tbody></table></div>'
			})
		].join('')
	};

	window.AppDashboards = { dashboards };
})();
