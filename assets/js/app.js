// Set dynamic year
        document.getElementById('current-year').textContent = new Date().getFullYear();

        // Bilingual Translations (English & Español)
        let currentLang = 'en';
        let currentHeroTab = 'realestate';

        const translations = {
            en: {
                topTagline: '<i class="fa-solid fa-language"></i> Hablamos Español — Tu Próximo Hogar',
                brandSubtitle: 'Real Estate & Mortgage',
                navServices: 'Real Estate & Loans',
                navNeighborhoods: 'PA Neighborhoods',
                navCalculator: 'Mortgage Calculator',
                navWhy: 'Why CasaHub PA',
                btnPreApproved: 'Get Pre-Approved',
                btnConsultation: 'Free Consultation',
                btnCallNow: 'Call Now',
                btnGetStarted: 'Get Started',
                heroBadge: 'One Roof. Two Solutions. Real Estate + Home Financing.',
                heroTitle: 'Buy, Sell & Finance Your <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-dark via-brand-primary to-lime-600">Pennsylvania Dream Home</span>',
                heroSubtitle: 'Skip the runaround between separate agents and lenders. <strong>CasaHub PA</strong> unites expert local real estate representation with tailored mortgage solutions across the <strong>Valverde Valley, Harborview/Stonegate, and Sierra Azul</strong>.',
                tabAgent: 'Real Estate Agent',
                tabMortgage: 'Mortgage Lending',
                heroTabRETitle: 'Looking to Buy or Sell in Eastern PA?',
                heroTabREDesc: 'Local market mastery in Valverde Valley, Harborview/Stonegate & Sierra Azul.',
                heroTabRECta: 'Explore Regions',
                heroTabMTTitle: 'Need Fast Mortgage Pre-Approval?',
                heroTabMTDesc: 'Compare FHA, VA, and Conventional rates with a local lending partner.',
                heroTabMTCta: 'Calculate Payment',
                directCallLabel: 'Direct Call / Text',
                metricRegionsTitle: '3 Regions',
                metricBilingualTitle: '100% Bilingual',
                pillarsTag: 'The CasaHub PA Advantage',
                pillarsHeading: 'Two Essential Services, One Seamless Experience',
                pillarsSubheading: 'Whether you are searching for the right community or locking in a competitive interest rate, our dual expertise saves you time, money, and stress.',
                pillar1Badge: 'PILLAR 01 • REAL ESTATE AGENT',
                pillar1Title: 'Buyer & Seller Representation',
                pillar1Desc: 'Deep local roots across Eastern Pennsylvania mean you get hyper-accurate pricing, off-market insights, and fierce negotiation from offer to closing table.',
                pillar1Cta: 'Explore Popular Neighborhoods',
                pillar2Badge: 'PILLAR 02 • MORTGAGE SOLUTIONS',
                pillar2Title: 'Tailored Home Loans & Pre-Approval',
                pillar2Desc: 'Know your exact buying power before you tour a single home. We structure competitive mortgage options designed around your financial goals.',
                pillar2Cta: 'Calculate Your Monthly Payment',
                neighTag: 'Regional Market Guides',
                neighHeading: 'Popular PA Neighborhoods We Serve',
                neighSubheading: 'From bustling historic downtowns to peaceful mountain communities, explore the top neighborhoods across our three core Pennsylvania regions.',
                filterAll: 'All Regions',
                calcBadge: 'Smart Mortgage Estimator',
                calcHeading: 'Estimate Your Monthly PA Payment',
                calcSubheading: 'Adjust home price, down payment, and loan term to plan your budget before making an offer.',
                calcEstLabel: 'Estimated Monthly Payment',
                calcPerMonth: '/ month',
                calcDisclaimer: 'Includes estimated PA property taxes & homeowners insurance.',
                calcLockBtn: 'Lock In Your Pre-Approval',
                contactTag: 'Connect With CasaHub PA',
                contactHeading: 'Ready to Make Your Move in Pennsylvania?',
                contactSubheading: 'Whether you need a Real Estate Agent, a Mortgage Pre-Approval, or both—reach out today for a no-pressure consultation in English or Spanish.',
                formTitle: 'Request Free Consultation',
                formSubmitBtn: 'Send Request to CasaHub PA'
            },
            es: {
                topTagline: '<i class="fa-solid fa-language"></i> We Speak English — Tu Próximo Hogar',
                brandSubtitle: 'Bienes Raíces e Hipotecas',
                navServices: 'Bienes Raíces y Préstamos',
                navNeighborhoods: 'Vecindarios en PA',
                navCalculator: 'Calculadora Hipotecaria',
                navWhy: 'Por Qué CasaHub PA',
                btnPreApproved: 'Pre-Aprobación',
                btnConsultation: 'Consulta Gratis',
                btnCallNow: 'Llamar Ahora',
                btnGetStarted: 'Comenzar',
                heroBadge: 'Un Solo Techo. Dos Soluciones. Bienes Raíces + Financiamiento.',
                heroTitle: 'Compra, Vende y Financia Tu <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-dark via-brand-primary to-lime-600">Hogar Soñado en Pensilvania</span>',
                heroSubtitle: 'Evita complicaciones entre agentes y prestamistas separados. <strong>CasaHub PA</strong> une asesoría inmobiliaria experta con soluciones hipotecarias a tu medida en <strong>Valverde Valley, Harborview/Stonegate y Sierra Azul</strong>.',
                tabAgent: 'Agente Inmobiliario',
                tabMortgage: 'Préstamos Hipotecarios',
                heroTabRETitle: '¿Buscas Comprar o Vender en el Este de PA?',
                heroTabREDesc: 'Dominio del mercado local en Valverde Valley, Harborview/Stonegate y Sierra Azul.',
                heroTabRECta: 'Explorar Regiones',
                heroTabMTTitle: '¿Necesitas Pre-Aprobación Rápida?',
                heroTabMTDesc: 'Compara préstamos FHA, VA y Convencionales con un experto local.',
                heroTabMTCta: 'Calcular Pago',
                directCallLabel: 'Llamada / Texto Directo',
                metricRegionsTitle: '3 Regiones',
                metricBilingualTitle: '100% Bilingüe',
                pillarsTag: 'La Ventaja CasaHub PA',
                pillarsHeading: 'Dos Servicios Esenciales, Una Sola Experiencia',
                pillarsSubheading: 'Ya sea que busques la comunidad ideal o asegurar una tasa de interés competitiva, nuestra doble experiencia te ahorra tiempo y dinero.',
                pillar1Badge: 'PILAR 01 • AGENTE DE BIENES RAÍCES',
                pillar1Title: 'Representación de Compradores y Vendedores',
                pillar1Desc: 'Profundas raíces locales en el este de Pensilvania para darte precios exactos y negociación estratégica desde la oferta hasta el cierre.',
                pillar1Cta: 'Explorar Vecindarios Populares',
                pillar2Badge: 'PILAR 02 • SOLUCIONES HIPOTECARIAS',
                pillar2Title: 'Préstamos Hipotecarios y Pre-Aprobación',
                pillar2Desc: 'Conoce tu poder de compra exacto antes de visitar casas. Estructuramos opciones hipotecarias diseñadas según tus metas financieras.',
                pillar2Cta: 'Calcula Tu Pago Mensual',
                neighTag: 'Guías Regionales del Mercado',
                neighHeading: 'Vecindarios Populares en PA que Servimos',
                neighSubheading: 'Desde centros históricos hasta comunidades tranquilas en las montañas, explora los mejores vecindarios en nuestras tres regiones de Pensilvania.',
                filterAll: 'Todas las Regiones',
                calcBadge: 'Estimador Hipotecario Inteligente',
                calcHeading: 'Calcula Tu Pago Mensual en PA',
                calcSubheading: 'Ajusta el precio de la vivienda, el pago inicial y el plazo del préstamo para planificar tu presupuesto.',
                calcEstLabel: 'Pago Mensual Estimado',
                calcPerMonth: '/ mes',
                calcDisclaimer: 'Incluye impuestos de propiedad estimados en PA y seguro de vivienda.',
                calcLockBtn: 'Obtén Tu Pre-Aprobación',
                contactTag: 'Conecta Con CasaHub PA',
                contactHeading: '¿Listo Para Dar el Paso en Pensilvania?',
                contactSubheading: 'Ya sea que necesites un Agente de Bienes Raíces, Pre-Aprobación Hipotecaria o ambos—contáctanos hoy en Español o Inglés.',
                formTitle: 'Solicitar Consulta Gratuita',
                formSubmitBtn: 'Enviar Solicitud a CasaHub PA'
            }
        };

        function setLanguage(lang) {
            currentLang = lang;
            const dict = translations[lang];

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (dict[key]) {
                    el.innerHTML = dict[key];
                }
            });

            // Sync all English / Español toggle buttons (top bar, mobile drawer, floating bottom bar)
            const activeTop = "px-2.5 py-1 rounded-md text-xs font-bold bg-lime-400 text-brand-dark transition";
            const inactiveTop = "px-2.5 py-1 rounded-md text-xs font-bold text-emerald-200 hover:text-white transition";
            document.getElementById('lang-en-btn').className = lang === 'en' ? activeTop : inactiveTop;
            document.getElementById('lang-es-btn').className = lang === 'es' ? activeTop : inactiveTop;

            const activeMobile = "px-3 py-1 rounded-md text-xs font-bold bg-brand-dark text-white";
            const inactiveMobile = "px-3 py-1 rounded-md text-xs font-bold text-slate-700";
            document.getElementById('mobile-lang-en').className = lang === 'en' ? activeMobile : inactiveMobile;
            document.getElementById('mobile-lang-es').className = lang === 'es' ? activeMobile : inactiveMobile;

            const activeBottom = "px-3 py-1.5 rounded-full text-xs font-extrabold bg-lime-400 text-brand-dark transition";
            const inactiveBottom = "px-3 py-1.5 rounded-full text-xs font-extrabold text-emerald-100 hover:text-white transition";
            document.getElementById('bottom-lang-en').className = lang === 'en' ? activeBottom : inactiveBottom;
            document.getElementById('bottom-lang-es').className = lang === 'es' ? activeBottom : inactiveBottom;

            // Refresh hero tab text in selected language
            setHeroTab(currentHeroTab);
        }

        // Mobile Navigation Toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Hero Dual-Pillar Tab Switcher
        function setHeroTab(mode) {
            currentHeroTab = mode;
            const dict = translations[currentLang];
            const btnRealEstate = document.getElementById('tab-realestate');
            const btnMortgage = document.getElementById('tab-mortgage');
            const title = document.getElementById('hero-tab-title');
            const desc = document.getElementById('hero-tab-desc');
            const cta = document.getElementById('hero-tab-cta');

            if (mode === 'realestate') {
                btnRealEstate.className = "py-2.5 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 bg-brand-dark text-white shadow";
                btnMortgage.className = "py-2.5 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 text-slate-600 hover:bg-slate-100";
                title.textContent = dict.heroTabRETitle;
                desc.textContent = dict.heroTabREDesc;
                cta.textContent = dict.heroTabRECta;
                cta.href = "#neighborhoods";
            } else {
                btnMortgage.className = "py-2.5 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 bg-brand-dark text-white shadow";
                btnRealEstate.className = "py-2.5 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 text-slate-600 hover:bg-slate-100";
                title.textContent = dict.heroTabMTTitle;
                desc.textContent = dict.heroTabMTDesc;
                cta.textContent = dict.heroTabMTCta;
                cta.href = "#mortgage-tools";
            }
        }

        // Neighborhood Region Filter
        function filterNeighborhoods(region) {
            const cards = document.querySelectorAll('.neighborhood-card');
            const buttons = document.querySelectorAll('.region-btn');

            buttons.forEach(btn => {
                if (btn.dataset.region === region) {
                    btn.className = "region-btn active px-4 py-2 rounded-xl text-sm font-bold bg-brand-dark text-white transition";
                } else {
                    btn.className = "region-btn px-4 py-2 rounded-xl text-sm font-bold bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200 transition";
                }
            });

            cards.forEach(card => {
                if (region === 'all' || card.dataset.region === region) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        }

        // Pre-fill Consultation Form when clicking a Neighborhood button
        function inquireNeighborhood(areaName) {
            const notesField = document.getElementById('notes');
            notesField.value = `I would like more information about buying/financing a home in the ${areaName}.`;
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        }

        // Interactive Mortgage Calculator Logic
        let selectedLoanTerm = 30;
        const priceSlider = document.getElementById('home-price');
        const downSlider = document.getElementById('down-payment');
        const rateSlider = document.getElementById('interest-rate');

        function setLoanTerm(years) {
            selectedLoanTerm = years;
            document.querySelectorAll('.term-btn').forEach(btn => {
                btn.className = "term-btn px-4 py-2 rounded-xl text-sm font-bold bg-slate-700 text-white hover:bg-slate-600";
            });
            document.getElementById(`term-${years}`).className = "term-btn px-4 py-2 rounded-xl text-sm font-bold bg-lime-400 text-brand-dark";
            calculateMortgage();
        }

        function calculateMortgage() {
            const homePrice = parseFloat(priceSlider.value);
            const downPercent = parseFloat(downSlider.value);
            const annualRate = parseFloat(rateSlider.value);

            const downDollar = Math.round(homePrice * (downPercent / 100));
            const loanAmount = homePrice - downDollar;

            // Update Input Displays
            document.getElementById('home-price-display').textContent = '$' + homePrice.toLocaleString();
            document.getElementById('down-payment-display').textContent = `${downPercent}% ($${downDollar.toLocaleString()})`;
            document.getElementById('interest-rate-display').textContent = annualRate.toFixed(2) + '%';
            document.getElementById('loan-amount-display').textContent = '$' + loanAmount.toLocaleString();

            // Monthly Principal & Interest Formula
            const monthlyRate = (annualRate / 100) / 12;
            const totalPayments = selectedLoanTerm * 12;
            let principalAndInterest = 0;

            if (monthlyRate > 0) {
                principalAndInterest = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
            } else {
                principalAndInterest = loanAmount / totalPayments;
            }

            // Estimated PA Property Taxes (~1.25% annual average) & Homeowners Insurance (~$1,200/yr)
            const estMonthlyTax = (homePrice * 0.0125) / 12;
            const estMonthlyIns = 100;
            const totalMonthly = Math.round(principalAndInterest + estMonthlyTax + estMonthlyIns);

            document.getElementById('pi-breakdown').textContent = '$' + Math.round(principalAndInterest).toLocaleString();
            document.getElementById('tax-breakdown').textContent = '$' + Math.round(estMonthlyTax).toLocaleString();
            document.getElementById('ins-breakdown').textContent = '$' + estMonthlyIns.toLocaleString();
            document.getElementById('monthly-total').textContent = '$' + totalMonthly.toLocaleString();
        }

        priceSlider.addEventListener('input', calculateMortgage);
        downSlider.addEventListener('input', calculateMortgage);
        rateSlider.addEventListener('input', calculateMortgage);
        calculateMortgage();

        // Form Submission Handler with Custom Modal
        const form = document.getElementById('consultation-form');
        const toastModal = document.getElementById('toast-modal');
        const toastMessage = document.getElementById('toast-message');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('fullName').value;
            const service = document.querySelector('input[name="serviceType"]:checked').value;
            const area = document.getElementById('targetArea').value;

            toastMessage.textContent = `Thank you, ${name}! Your ${service} inquiry for ${area} has been received. Call or text us anytime at 555-010-0199 for immediate assistance.`;
            toastModal.classList.remove('hidden');
            toastModal.classList.add('flex');
            form.reset();
        });

        function closeToastModal() {
            toastModal.classList.add('hidden');
            toastModal.classList.remove('flex');
        }
