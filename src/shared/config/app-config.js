(function () {
	const ROLE_OPTIONS = [
		{ key: 'admin', label: 'Administrator / Wlasciciel' },
		{ key: 'ofertowanie', label: 'Ofertowanie' },
		{ key: 'bok', label: 'Biuro Obslugi Klienta' },
		{ key: 'booking', label: 'Booking / Hotele' },
		{ key: 'bilety', label: 'Bilety Lotnicze' },
		{ key: 'ksiegowosc', label: 'Ksiegowosc' },
		{ key: 'marketing', label: 'Sprzedaz / Marketing' },
		{ key: 'pilot', label: 'Pilot' }
	];

	const PAGE_OPTIONS = [
		{ key: 'dashboard', label: 'Dashboard' },
		{ key: 'crm', label: 'CRM / Klienci' },
		{ key: 'zapytania', label: 'Zapytania i Oferty' },
		{ key: 'grupy', label: 'Grupy / Imprezy' },
		{ key: 'rezerwacje', label: 'Rezerwacje' },
		{ key: 'umowy', label: 'Umowy i Dokumenty' },
		{ key: 'platnosci', label: 'Platnosci' },
		{ key: 'ksiegowosc', label: 'Ksiegowosc' },
		{ key: 'bilety', label: 'Bilety Lotnicze' },
		{ key: 'hotele', label: 'Booking / Hotele' },
		{ key: 'msze', label: 'Msze Swiete' },
		{ key: 'wysylki', label: 'Wysylki / Logistyka' },
		{ key: 'teczka', label: 'Teczka Pilota' },
		{ key: 'poczta', label: 'Poczta' },
		{ key: 'sms', label: 'SMS' },
		{ key: 'czat', label: 'Czat wewnetrzny' },
		{ key: 'kalendarz', label: 'Kalendarz' },
		{ key: 'leady', label: 'Leady' },
		{ key: 'kampanie', label: 'Kampanie' },
		{ key: 'social', label: 'Social Media' },
		{ key: 'raporty', label: 'Raporty' },
		{ key: 'ustawienia', label: 'Ustawienia' }
	];

	const STATUS_META = {
		open: { label: 'Otwarte', className: 'status-open' },
		in_review: { label: 'W analizie', className: 'status-review' },
		resolved: { label: 'Zakonczone', className: 'status-resolved' }
	};

	const STATUS_ACTIONS = [
		{ key: 'open', label: 'Otworz', variant: 'outline' },
		{ key: 'in_review', label: 'W analizie', variant: 'outline' },
		{ key: 'resolved', label: 'Zakoncz', variant: 'primary' }
	];

	const PRIORITY_META = {
		low: 'Niski',
		medium: 'Sredni',
		high: 'Wysoki'
	};

	const CATEGORY_META = {
		ux: 'UX / Czytelnosc',
		data: 'Dane / Logika',
		workflow: 'Proces',
		copy: 'Tresc / Nazewnictwo'
	};

	const FEEDBACK_SUMMARY = [
		{ key: 'open', label: 'Otwarte', caption: 'Do doprecyzowania z klientem', cardClassName: 'accent' },
		{ key: 'in_review', label: 'W analizie', caption: 'W pracy zespolu wdrozeniowego', cardClassName: '' },
		{ key: 'resolved', label: 'Zakonczone', caption: 'Uzgodnione i zamkniete', cardClassName: 'success' }
	];

	const PLACEHOLDER_STEPS = [
		{ title: 'Widok jest gotowy do akceptacji', description: 'Ta sekcja pokazuje, jak wyglada makieta procesu dla wybranej roli i funkcjonalnosci.' },
		{ title: 'Klient dodaje uwage lub komentarz', description: 'Kazda uwaga zapisuje sie w jednym wspolnym pliku JSON obslugiwanym przez lokalny backend.' },
		{ title: 'Zespol odpowiada i zamyka temat', description: 'Watek komunikacji i status uwagi sa wspolne dla wszystkich osob, ktore wejda pod ten sam link.' }
	];

	const PLACEHOLDER_DISCUSSION_POINTS = [
		'Ktore pola musza byc obowiazkowe na starcie procesu.',
		'Jakie akcje maja byc widoczne dla klienta, a jakie tylko dla zespolu Matteo.',
		'Jak ma wygladac logika walidacji, blokad i statusow.'
	];

	function getRoleLabel(roleKey) {
		return ROLE_OPTIONS.find((item) => item.key === roleKey)?.label || roleKey;
	}

	function getPageLabel(pageKey) {
		return PAGE_OPTIONS.find((item) => item.key === pageKey)?.label || pageKey;
	}

	function createViewLabel(roleKey, pageKey) {
		return `${getPageLabel(pageKey)} / ${getRoleLabel(roleKey)}`;
	}

	function resolveApiBase() {
		if (window.location.protocol === 'file:') {
			return 'http://localhost:3000/api';
		}
		return '/api';
	}

	window.AppConfig = {
		API_BASE: resolveApiBase(),
		STORAGE_KEYS: {
			authorName: 'matteo-feedback-author'
		},
		ROLE_OPTIONS,
		PAGE_OPTIONS,
		STATUS_META,
		STATUS_ACTIONS,
		PRIORITY_META,
		CATEGORY_META,
		FEEDBACK_SUMMARY,
		PLACEHOLDER_STEPS,
		PLACEHOLDER_DISCUSSION_POINTS,
		getRoleLabel,
		getPageLabel,
		createViewLabel
	};
})();