[CmdletBinding()]
param(
    [string]$Reference = '',
    [string]$Target    = ''
)

$root = $PSScriptRoot
if ([string]::IsNullOrEmpty($root)) { $root = Split-Path -Parent $PSCommandPath }
$parent = Split-Path -Parent $root

if ([string]::IsNullOrWhiteSpace($Reference)) { $Reference = Join-Path $parent 'casahub_pa_real_estate_mortgage_hub.html' }
if ([string]::IsNullOrWhiteSpace($Target))    { $Target    = Join-Path $parent 'index.html' }

$css  = Join-Path $parent 'assets\css\styles.css'
$app  = Join-Path $parent 'assets\js\app.js'
$conf = Join-Path $parent 'assets\js\tailwind-config.js'
$logo = Join-Path $parent 'assets\img\jt.jpg'

$script:failures = 0

function Assert-Check {
    param([bool]$Condition, [string]$Label, [string]$Detail = '')
    if ($Condition) {
        Write-Host "PASS  $Label" -ForegroundColor Green
    } else {
        Write-Host "FAIL  $Label $Detail" -ForegroundColor Red
        $script:failures++
    }
}

Write-Host '=== QA de integridad - CasaHub PA (version separada) ===' -ForegroundColor Cyan
Write-Host "Referencia historica: $Reference"
Write-Host "Sitio:                $Target"
Write-Host ''

foreach ($f in @($Reference, $Target, $css, $app, $conf, $logo)) {
    Assert-Check (Test-Path -LiteralPath $f) "Existe: $f"
}

if ($script:failures -eq 0) {
    $refHash = (Get-FileHash -LiteralPath $Reference -Algorithm SHA256).Hash
    $tgtHash = (Get-FileHash -LiteralPath $Target -Algorithm SHA256).Hash
    Write-Host "Hash historico (referencia original): $refHash"
    Write-Host "Hash del sitio actual:                $tgtHash"
    Write-Host '(Los hashes difieren por los cambios acordados: division de archivos, datos ficticios y credito.)'

    $html = Get-Content -LiteralPath $Target -Raw
    $js   = Get-Content -LiteralPath $app -Raw
    $cssText = Get-Content -LiteralPath $css -Raw

    Assert-Check $html.Contains('<title>CasaHub PA | Real Estate & Mortgage Solutions in Eastern PA</title>') 'Titulo exacto'
    Assert-Check $html.Contains('lang="en" class="scroll-smooth"') 'Atributos del <html>'
    Assert-Check $html.Contains('href="assets/css/styles.css"') 'Enlace al CSS externo'
    Assert-Check $html.Contains('src="assets/js/tailwind-config.js"') 'Config de Tailwind externa'
    Assert-Check $html.Contains('src="assets/js/app.js"') 'JS de la app externo'
    Assert-Check (-not ($html -match '<script>\s*[^<]')) 'Sin codigo JS inline en el HTML'

    Assert-Check (([regex]::Matches($html, 'data-i18n=')).Count -eq 49) '49 atributos data-i18n'
    Assert-Check (([regex]::Matches($html, 'images\.unsplash\.com/photo-')).Count -eq 7) '7 fotos de Unsplash'
    Assert-Check (([regex]::Matches($html, 'onerror="this.src=')).Count -eq 7) '7 fallbacks onerror'

    foreach ($id in @('dual-services', 'neighborhoods', 'mortgage-tools', 'about', 'contact')) {
        Assert-Check $html.Contains("id=`"$id`"") "Seccion id=$id"
    }
    foreach ($id in @('lang-en-btn', 'lang-es-btn', 'mobile-lang-en', 'mobile-lang-es', 'bottom-lang-en', 'bottom-lang-es')) {
        Assert-Check $html.Contains("id=`"$id`"") "Boton de idioma id=$id"
    }
    foreach ($fn in @('setLanguage', 'setHeroTab', 'filterNeighborhoods', 'inquireNeighborhood', 'calculateMortgage', 'setLoanTerm', 'closeToastModal')) {
        Assert-Check ($js -match "function\s+$fn\s*\(") "Funcion JS $fn (app.js)"
    }

    Assert-Check $html.Contains('cdn.tailwindcss.com') 'CDN de Tailwind'
    Assert-Check $html.Contains('fonts.googleapis.com') 'Google Fonts'
    Assert-Check $html.Contains('cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0') 'Font Awesome 6.4.0'

    foreach ($value in @('$325,000', '5% ($16,250)', '6.25%', '$2,340', '$1,901', '$339', '$100', '$308,750')) {
        Assert-Check $html.Contains($value) "Valor por defecto $value"
    }

    # Datos ficticios
    Assert-Check (([regex]::Matches($html + $js, '555-010-0199|5550100199|\(555\) 010-0199')).Count -ge 10) 'Telefono ficticio presente'
    Assert-Check ((($html + $js) -notmatch 'tel:570|570-589|\(570\)')) 'Sin telefono real 570'
    Assert-Check (-not ($html + $js).Contains('5705890012')) 'Sin tel:5705890012'
    Assert-Check ($html.Contains('nombre@ejemplo.com') -and -not ($html + $js).Contains('you@example.com')) 'Correo ficticio'
    foreach ($old in @('Lehigh', 'Wilkes-Barre', 'Scranton', 'Poconos', 'Bethlehem', 'Allentown', 'Easton', 'Emmaus', 'Nazareth', 'Whitehall', 'Stroudsburg', 'Dallas', 'Pittston', 'Dunmore', 'Brodheadsville', 'Wallenpaupack')) {
        Assert-Check ((($html + $js) -notmatch "\b$old\b")) "Sin nombre real: $old"
    }
    foreach ($new in @('Valverde Valley', 'Harborview', 'Stonegate', 'Sierra Azul', 'Bethalia', 'Allenton', 'Eastonia')) {
        Assert-Check (($html + $js).Contains($new)) "Nombre ficticio: $new"
    }

    # Credito del autor
    Assert-Check $html.Contains('https://jon-torlen.github.io/') 'Link del portafolio'
    Assert-Check $html.Contains('creado por:') 'Texto creado por:'
    Assert-Check $html.Contains('Jonathan Toro') 'Nombre del autor'
    Assert-Check $html.Contains('assets/img/jt.jpg') 'Imagen del credito'
    Assert-Check $cssText.Contains('.creator-avatar') 'CSS de la imagen del credito'
    Assert-Check ($cssText.Contains('width: 22px') -and $cssText.Contains('height: 22px')) 'Avatar pequeno (22px)'

    Assert-Check $html.Contains('Equal Housing Opportunity') 'Aviso Equal Housing Opportunity'
}

Write-Host ''
if ($script:failures -eq 0) {
    Write-Host 'RESULTADO: PASS - estructura, datos ficticios y credito verificados.' -ForegroundColor Green
    exit 0
} else {
    Write-Host "RESULTADO: FAIL - $($script:failures) check(s) fallaron." -ForegroundColor Red
    exit 1
}
