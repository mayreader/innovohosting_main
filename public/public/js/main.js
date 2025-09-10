document.addEventListener('DOMContentLoaded', () => {
    // Get all "navbar-burger" elements
    const $navbarBurgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);

    // Check if there are any navbar burgers
    if ($navbarBurgers.length > 0) {
        // Add a click event on each of them
        $navbarBurgers.forEach(el => {
            el.addEventListener('click', () => {
                // Get the target from the "data-target" attribute
                const target = el.dataset.target;
                const $target = document.getElementById(target);

                // Toggle the "is-active" class on both the "navbar-burger" and the "navbar-menu"
                el.classList.toggle('is-active');
                $target.classList.toggle('is-active');
            });
        });
    }

    // Light/Dark Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = themeToggle.querySelector('.fas');
        if (document.body.classList.contains('light-mode')) {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    });

    // Currency Data with Base USD Prices
    const currencyBasePrices = {
        USD: {
            symbol: '$',
            vps: { price: 4.08, oldPrice: 5.45 },
            vds: { price: 51.04, oldPrice: 63.79 },
            dedicated: { price: 137.61, oldPrice: 152.90 }
        },
        EUR: { symbol: '€' },
        AUD: { symbol: 'A$' }
    };

    const currencyOptions = document.querySelectorAll('.currency-option');
    const currentCurrencySpan = document.getElementById('current-currency');

    // Simulate API rates to avoid needing a real API key for the preview.
    // In a real application, you would replace this with a fetch call.
    // Example: const apiKey = 'YOUR_API_KEY_HERE';
    // fetch('https://api.freecurrencyapi.com/v1/latest?apikey=' + apiKey + '&currencies=EUR,AUD&base_currency=USD')
    // .then(response => response.json())
    // .then(data => { mockRates.EUR = data.data.EUR; mockRates.AUD = data.data.AUD; });
    const mockRates = {
        'EUR': 0.93,
        'AUD': 1.51
    };

    currencyOptions.forEach(option => {
        option.addEventListener('click', (event) => {
            const newCurrency = event.currentTarget.dataset.currency;
            updatePrices(newCurrency);
            currentCurrencySpan.textContent = newCurrency;
        });
    });

    function updatePrices(currency) {
        // Check if the selected currency is the base currency (USD)
        if (currency === 'USD') {
            document.getElementById('vps-price-symbol').textContent = currencyBasePrices.USD.symbol;
            document.getElementById('vps-price').textContent = Math.floor(currencyBasePrices.USD.vps.price);
            document.getElementById('vps-decimal').textContent = (currencyBasePrices.USD.vps.price % 1).toFixed(2).substring(2);
            document.getElementById('vps-old-price').textContent = currencyBasePrices.USD.symbol + currencyBasePrices.USD.vps.oldPrice.toFixed(2);

            document.getElementById('vds-price-symbol').textContent = currencyBasePrices.USD.symbol;
            document.getElementById('vds-price').textContent = Math.floor(currencyBasePrices.USD.vds.price);
            document.getElementById('vds-decimal').textContent = (currencyBasePrices.USD.vds.price % 1).toFixed(2).substring(2);
            document.getElementById('vds-old-price').textContent = currencyBasePrices.USD.symbol + currencyBasePrices.USD.vds.oldPrice.toFixed(2);

            document.getElementById('dedicated-price-symbol').textContent = currencyBasePrices.USD.symbol;
            document.getElementById('dedicated-price').textContent = Math.floor(currencyBasePrices.USD.dedicated.price);
            document.getElementById('dedicated-decimal').textContent = (currencyBasePrices.USD.dedicated.price % 1).toFixed(2).substring(2);
            document.getElementById('dedicated-old-price').textContent = currencyBasePrices.USD.symbol + currencyBasePrices.USD.dedicated.oldPrice.toFixed(2);

        } else {
            const rate = mockRates[currency];
            const symbol = currencyBasePrices[currency].symbol;

            const vpsNewPrice = (currencyBasePrices.USD.vps.price * rate).toFixed(2);
            const vdsNewPrice = (currencyBasePrices.USD.vds.price * rate).toFixed(2);
            const dedicatedNewPrice = (currencyBasePrices.USD.dedicated.price * rate).toFixed(2);

            const vpsOldNewPrice = (currencyBasePrices.USD.vps.oldPrice * rate).toFixed(2);
            const vdsOldNewPrice = (currencyBasePrices.USD.vds.oldPrice * rate).toFixed(2);
            const dedicatedOldNewPrice = (currencyBasePrices.USD.dedicated.oldPrice * rate).toFixed(2);

            // Update VPS
            document.getElementById('vps-price-symbol').textContent = symbol;
            document.getElementById('vps-price').textContent = Math.floor(vpsNewPrice);
            document.getElementById('vps-decimal').textContent = (vpsNewPrice % 1).toFixed(2).substring(2);
            document.getElementById('vps-old-price').textContent = symbol + vpsOldNewPrice;

            // Update VDS
            document.getElementById('vds-price-symbol').textContent = symbol;
            document.getElementById('vds-price').textContent = Math.floor(vdsNewPrice);
            document.getElementById('vds-decimal').textContent = (vdsNewPrice % 1).toFixed(2).substring(2);
            document.getElementById('vds-old-price').textContent = symbol + vdsOldNewPrice;

            // Update Dedicated
            document.getElementById('dedicated-price-symbol').textContent = symbol;
            document.getElementById('dedicated-price').textContent = Math.floor(dedicatedNewPrice);
            document.getElementById('dedicated-decimal').textContent = (dedicatedNewPrice % 1).toFixed(2).substring(2);
            document.getElementById('dedicated-old-price').textContent = symbol + dedicatedOldNewPrice;
        }
    }
});