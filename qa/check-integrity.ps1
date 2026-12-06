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

$script:failures = 0

function Assert-Check {
    param(
        [bool]$Condition,
        [string]$Label,
        [string]$Detail = ''
    )
    if ($Condition) {
        Write-Host "PASS  $Label" -ForegroundColor Green
    } else {
        Write-Host "FAIL  $Label $Detail" -ForegroundColor Red
        $script:failures++
    }
}

Write-Host '=== QA de integridad - CasaHub PA ===' -ForegroundColor Cyan
Write-Host "Referencia: $Reference"
Write-Host "Destino:    $Target"
Write-Host ''

Assert-Check (Test-Path -LiteralPath $Reference) 'Existe el archivo de referencia'
Assert-Check (Test-Path -LiteralPath $Target) 'Existe index.html'

if ($script:failures -eq 0) {
    $refHash = (Get-FileHash -LiteralPath $Reference -Algorithm SHA256).Hash
    $tgtHash = (Get-FileHash -LiteralPath $Target -Algorithm SHA256).Hash
    Assert-Check ($refHash -eq $tgtHash) 'SHA256 identico (codigo byte-por-byte)'
    Write-Host "    ref=$refHash"
    Write-Host "    tgt=$tgtHash"

    $html = Get-Content -LiteralPath $Target -Raw

    Assert-Check $html.Contains('<title>CasaHub PA | Real Estate & Mortgage Solutions in Eastern PA</title>') 'Titulo exacto'
    Assert-Check $html.Contains('lang="en" class="scroll-smooth"') 'Atributos del <html>'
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
        Assert-Check ($html -match "function\s+$fn\s*\(") "Funcion JS $fn"
    }

    Assert-Check $html.Contains('cdn.tailwindcss.com') 'CDN de Tailwind'
    Assert-Check $html.Contains('fonts.googleapis.com') 'Google Fonts'
    Assert-Check $html.Contains('cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0') 'Font Awesome 6.4.0'

    foreach ($value in @('$325,000', '5% ($16,250)', '6.25%', '$2,340', '$1,901', '$339', '$100', '$308,750')) {
        Assert-Check $html.Contains($value) "Valor por defecto $value"
    }

    Assert-Check (([regex]::Matches($html, '570-589-0012|5705890012')).Count -ge 5) 'Telefono 570-589-0012 presente'
    Assert-Check $html.Contains('Equal Housing Opportunity') 'Aviso Equal Housing Opportunity'
}

Write-Host ''
if ($script:failures -eq 0) {
    Write-Host 'RESULTADO: PASS - copia exacta verificada.' -ForegroundColor Green
    exit 0
} else {
    Write-Host "RESULTADO: FAIL - $($script:failures) check(s) fallaron." -ForegroundColor Red
    exit 1
}
