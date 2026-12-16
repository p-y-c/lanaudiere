/* qgis2web custom JavaScript. Loaded after the generated map scripts. TEST */ 
(function () {
  if (typeof jsonSource_Profilsparent_11 === 'undefined') {
    console.warn('Source de référence jsonSource_Profilsparent_11 introuvable.');
    return;
  }

  const sharedHexSource = jsonSource_Profilsparent_11;

  const secondaryHexLayers = [
    typeof lyr_Densitrsidentielle_2 !== 'undefined' ? lyr_Densitrsidentielle_2 : null,
    typeof lyr_IndicededfavorisationComRTS_3 !== 'undefined' ? lyr_IndicededfavorisationComRTS_3 : null,
    typeof lyr_Superficieduplusgrandparcfrais400m_4 !== 'undefined' ? lyr_Superficieduplusgrandparcfrais400m_4 : null,
    typeof lyr_Partdesuperficieenlotdechaleur_5 !== 'undefined' ? lyr_Partdesuperficieenlotdechaleur_5 : null,
    typeof lyr_Diversitrsidentielle_6 !== 'undefined' ? lyr_Diversitrsidentielle_6 : null,
    typeof lyr_Tauxdemnageslocataires_7 !== 'undefined' ? lyr_Tauxdemnageslocataires_7 : null,
    typeof lyr_Scoredestinations_8 !== 'undefined' ? lyr_Scoredestinations_8 : null,
    typeof lyr_Tauxmarchabilit_9 !== 'undefined' ? lyr_Tauxmarchabilit_9 : null,
    typeof lyr_Profilsdtaills_10 !== 'undefined' ? lyr_Profilsdtaills_10 : null
  ].filter(Boolean);

  secondaryHexLayers.forEach((lyr) => {
    lyr.setSource(sharedHexSource);
  });

  [
    typeof lyr_Primtresdurbanisation_13 !== 'undefined' ? lyr_Primtresdurbanisation_13 : null,
    typeof lyr_ReseaudemarcheMandres_14 !== 'undefined' ? lyr_ReseaudemarcheMandres_14 : null,
    typeof lyr_Masquesanslogements_12 !== 'undefined' ? lyr_Masquesanslogements_12 : null
  ]
    .filter(Boolean)
    .forEach((lyr) => {
      lyr.set('interactive', false);
    });

  window.carrefourHex = {
    sharedHexSource,
    allHexLayers: [lyr_Profilsparent_11, ...secondaryHexLayers].filter(Boolean)
  };
})();

// SÉLECTION (CLIC, POLYGONE ET PÉRIMÈTRES D'URBANISATION)
(function () {
  function initSelectionTool() {
    if (typeof ol === 'undefined' || typeof jsonSource_Profilsparent_11 === 'undefined') {
      return;
    }

    const olMap =
      window.map ||
      (typeof lyr_Profilsparent_11 !== 'undefined' && lyr_Profilsparent_11.getMap && lyr_Profilsparent_11.getMap());

    const selectableHexLayers = [
      typeof lyr_Profilsparent_11 !== 'undefined' ? lyr_Profilsparent_11 : null,
      typeof lyr_Profilsdtaills_10 !== 'undefined' ? lyr_Profilsdtaills_10 : null,
      typeof lyr_Tauxmarchabilit_9 !== 'undefined' ? lyr_Tauxmarchabilit_9 : null,
      typeof lyr_Scoredestinations_8 !== 'undefined' ? lyr_Scoredestinations_8 : null,
      typeof lyr_Tauxdemnageslocataires_7 !== 'undefined' ? lyr_Tauxdemnageslocataires_7 : null,
      typeof lyr_Diversitrsidentielle_6 !== 'undefined' ? lyr_Diversitrsidentielle_6 : null,
      typeof lyr_Partdesuperficieenlotdechaleur_5 !== 'undefined' ? lyr_Partdesuperficieenlotdechaleur_5 : null,
      typeof lyr_Superficieduplusgrandparcfrais400m_4 !== 'undefined' ? lyr_Superficieduplusgrandparcfrais400m_4 : null,
      typeof lyr_IndicededfavorisationComRTS_3 !== 'undefined' ? lyr_IndicededfavorisationComRTS_3 : null,
      typeof lyr_Densitrsidentielle_2 !== 'undefined' ? lyr_Densitrsidentielle_2 : null
    ].filter(Boolean);

    const excludedSelectionLayers = new Set(
      [
        typeof lyr_Primtresdurbanisation_13 !== 'undefined' ? lyr_Primtresdurbanisation_13 : null,
        typeof lyr_ReseaudemarcheMandres_14 !== 'undefined' ? lyr_ReseaudemarcheMandres_14 : null,
        typeof lyr_Masquesanslogements_12 !== 'undefined' ? lyr_Masquesanslogements_12 : null
      ].filter(Boolean)
    );

    selectableHexLayers.forEach((lyr) => {
      lyr.set('interactive', false);
    });
    excludedSelectionLayers.forEach((lyr) => {
      lyr.set('interactive', false);
    });

    const popupEl = document.getElementById('popup');
    if (popupEl) {
      popupEl.style.display = 'none';
    }

    if (!olMap) {
      setTimeout(initSelectionTool, 200);
      return;
    }

    function getActiveThematicLayer() {
      const visibles = selectableHexLayers.filter((l) => l.getVisible());
      if (!visibles.length) return selectableHexLayers[0] || null;
      visibles.sort((a, b) => (b.getZIndex() || 0) - (a.getZIndex() || 0));
      return visibles[0];
    }

    const highlightSource = new ol.source.Vector();
    const highlightLayer = new ol.layer.Vector({
      source: highlightSource,
      zIndex: 999,
      style: new ol.style.Style({
        stroke: new ol.style.Stroke({ color: '#ff5500', width: 2.5 }),
        fill: new ol.style.Fill({ color: 'rgba(255, 85, 0, 0.18)' })
      })
    });
    olMap.addLayer(highlightLayer);

    const perimHighlightSource = new ol.source.Vector();
    const perimHighlightLayer = new ol.layer.Vector({
      source: perimHighlightSource,
      zIndex: 998,
      style: new ol.style.Style({
        stroke: new ol.style.Stroke({ color: '#0055cc', width: 3 }),
        fill: new ol.style.Fill({ color: 'rgba(0, 85, 204, 0.08)' })
      })
    });
    olMap.addLayer(perimHighlightLayer);

    const panel = document.createElement('div');
    panel.id = 'hex-selection-panel';
    panel.style.cssText =
      'position:fixed;bottom:12px;left:12px;z-index:1200;width:330px;max-height:75vh;overflow:auto;' +
      'background:#fff;border:1px solid #ccc;border-radius:6px;padding:10px;font-family:sans-serif;font-size:12px;box-shadow:0 2px 8px rgba(0,0,0,.15)';

    const hasPerimLayer =
      typeof lyr_Primtresdurbanisation_13 !== 'undefined' &&
      typeof jsonSource_Primtresdurbanisation_13 !== 'undefined';

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>Sélection d'hexagones</strong>
        <button id="sel-clear-btn" type="button" style="cursor:pointer;">Effacer</button>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <button id="sel-mode-click" type="button" style="flex:1;cursor:pointer;font-weight:bold;">Clic</button>
        <button id="sel-mode-poly" type="button" style="flex:1;cursor:pointer;">Polygone</button>
      </div>
      ${
        hasPerimLayer
          ? `<div style="margin-bottom:8px;">
               <label for="sel-perim-select" style="display:block;margin-bottom:3px;color:#444;">Périmètre d'urbanisation :</label>
               <select id="sel-perim-select" style="width:100%;padding:4px;font-size:12px;">
                 <option value="">-- Choisir un périmètre --</option>
               </select>
             </div>`
          : ''
      }
      <div id="sel-results" style="color:#333;">Cliquez sur un hexagone, passez en mode Polygone ou choisissez un périmètre.</div>
    `;
    document.body.appendChild(panel);

    const resultsEl = panel.querySelector('#sel-results');
    const btnClick = panel.querySelector('#sel-mode-click');
    const btnPoly = panel.querySelector('#sel-mode-poly');
    const btnClear = panel.querySelector('#sel-clear-btn');
    const perimSelect = panel.querySelector('#sel-perim-select');

    let drawInteraction = null;
    let currentMode = 'click';
    let selectedFeatures = [];

    function formatNum(n) {
      return Number.isFinite(n) ? Number(n.toFixed(1)) : 'N/D';
    }

    function formatPercent(count, total) {
      if (!total) return '0,0 %';
      return `${((count / total) * 100).toFixed(1).replace('.', ',')} %`;
    }

    function computeAverage(features, field) {
      const vals = features
        .map((f) => f.get(field))
        .filter((v) => v !== null && v !== undefined && v !== '' && !Number.isNaN(Number(v)))
        .map(Number);
      if (!vals.length) return null;
      return vals.reduce((acc, v) => acc + v, 0) / vals.length;
    }

    function computeSum(features, field) {
      const vals = features
        .map((f) => f.get(field))
        .filter((v) => v !== null && v !== undefined && v !== '' && !Number.isNaN(Number(v)))
        .map(Number);
      if (!vals.length) return 0;
      return vals.reduce((acc, v) => acc + v, 0);
    }

    function formatHexHeader(viewLabel, nb, contextTitle) {
      const headerLine = contextTitle
        ? `<div style="margin-bottom:6px;color:#0055cc;"><b>${contextTitle}</b></div>`
        : '';
      return `${headerLine}<div style="margin-bottom:6px;color:#555;">Vue active : <b>${viewLabel}</b> (${nb} ${nb > 1 ? 'hexagones' : 'hexagone'})</div>`;
    }

    function renderRuleBreakdown(features, rules) {
      const nb = features.length;
      const counts = {};
      rules.forEach((r) => {
        counts[r.label] = 0;
      });
      let otherCount = 0;

      features.forEach((f) => {
        const ctx = { feature: f, variables: {} };
        const matched = rules.find((r) => {
          try {
            return Boolean(r.fn(ctx));
          } catch (e) {
            return false;
          }
        });
        if (matched) {
          counts[matched.label] += 1;
        } else {
          otherCount += 1;
        }
      });

      return rules
        .filter((r) => counts[r.label] > 0)
        .map((r) => `<li>${r.label} : <b>${counts[r.label]}</b> (${formatPercent(counts[r.label], nb)})</li>`)
        .concat(
          otherCount > 0
            ? [`<li>Autres / non classés : <b>${otherCount}</b> (${formatPercent(otherCount, nb)})</li>`]
            : []
        )
        .join('');
    }

    // 1. Profilsparent_11
    const PROFILS_PARENT_LABELS = {
      '1': 'Optimal',
      '2': 'Bon',
      '3': 'Moyen',
      '4': 'Faible',
      '0': 'Hors profil (sans logement)'
    };

    function renderProfilsparent11(features, contextTitle, resultsEl) {
      const nb = features.length;
      const totalLogements = computeSum(features, 'somme_logements');
      const densiteMoyenne = nb > 0 ? totalLogements / nb : 0;

      const counts = {};
      features.forEach((f) => {
        const raw = f.get('Profils parents');
        const key = raw === null || raw === undefined || String(raw).trim() === '' ? 'NULL' : String(raw);
        counts[key] = (counts[key] || 0) + 1;
      });

      const order = ['1', '2', '3', '4', '0'];
      const extraKeys = Object.keys(counts)
        .filter((k) => !order.includes(k))
        .sort((a, b) => a.localeCompare(b, 'fr'));

      const distHtml = [...order, ...extraKeys]
        .filter((k) => counts[k] > 0)
        .map((k) => {
          const label = PROFILS_PARENT_LABELS[k] || (k === 'NULL' ? 'Sans valeur' : k);
          return `<li>${label} : <b>${counts[k]}</b> (${formatPercent(counts[k], nb)})</li>`;
        })
        .join('');

      resultsEl.innerHTML = `
        ${formatHexHeader('Profils «parent»', nb, contextTitle)}
        <div><b>Nombre de logements :</b> ${formatNum(totalLogements)}</div>
        <div><b>Densité moyenne :</b> ${formatNum(densiteMoyenne)}</div>
        <div style="margin-top:6px;"><b>Répartition (Profils parents) :</b><ul style="margin:4px 0 0 16px;padding:0;">${distHtml}</ul></div>
      `;
    }

    // 2. Profilsdtaills_10
    const PROFILS_DETAILLES_LABELS = {
      '1': '1 - Optimal',
      '2a': '2a - Bon - force destinations',
      '2b': '2b - Bon - force marchabilité',
      '3a': '3a - Moyen - force habitation',
      '3b': '3b - Moyen - force marchabilité',
      '3c': '3c - Moyen - force destinations',
      '4a': '4a - Faible - force habitation',
      '4b': '4b - Faible',
      '4c': '4c - Très faible',
      '0': '0 - Hors catégorie'
    };

    function renderProfilsdtaills10(features, contextTitle, resultsEl) {
      const nb = features.length;
      const totalLogements = computeSum(features, 'somme_logements');
      const densiteMoyenne = nb > 0 ? totalLogements / nb : 0;

      const counts = {};
      features.forEach((f) => {
        const raw = f.get('profils_detailles');
        const key = raw === null || raw === undefined || String(raw).trim() === '' ? 'NULL' : String(raw);
        counts[key] = (counts[key] || 0) + 1;
      });

      const order = ['1', '2a', '2b', '3a', '3b', '3c', '4a', '4b', '4c', '0'];
      const extraKeys = Object.keys(counts)
        .filter((k) => !order.includes(k))
        .sort((a, b) => a.localeCompare(b, 'fr'));

      const distHtml = [...order, ...extraKeys]
        .filter((k) => counts[k] > 0)
        .map((k) => {
          const label = PROFILS_DETAILLES_LABELS[k] || (k === 'NULL' ? 'Sans valeur' : k);
          return `<li>${label} : <b>${counts[k]}</b> (${formatPercent(counts[k], nb)})</li>`;
        })
        .join('');

      resultsEl.innerHTML = `
        ${formatHexHeader('Profils détaillés', nb, contextTitle)}
        <div><b>Nombre de logements :</b> ${formatNum(totalLogements)}</div>
        <div><b>Densité moyenne :</b> ${formatNum(densiteMoyenne)}</div>
        <div style="margin-top:6px;"><b>Répartition (Profils détaillés) :</b><ul style="margin:4px 0 0 16px;padding:0;">${distHtml}</ul></div>
      `;
    }

    // 3. Tauxmarchabilit_9
    const MARCHABILITE_RULES = [
      {
        label: 'Très faible (0 - 25)',
        fn: typeof exp_Tauxmarchabilit_9rule0_eval_expression === 'function'
          ? exp_Tauxmarchabilit_9rule0_eval_expression
          : (ctx) => ctx.feature.get('taux_voies_march_combine') <= 25.0
      },
      {
        label: 'Faible (25 - 50)',
        fn: typeof exp_Tauxmarchabilit_9rule1_eval_expression === 'function'
          ? exp_Tauxmarchabilit_9rule1_eval_expression
          : (ctx) => ctx.feature.get('taux_voies_march_combine') > 25.0 && ctx.feature.get('taux_voies_march_combine') <= 50.0
      },
      {
        label: 'Moyen (50 - 70)',
        fn: typeof exp_Tauxmarchabilit_9rule2_eval_expression === 'function'
          ? exp_Tauxmarchabilit_9rule2_eval_expression
          : (ctx) => ctx.feature.get('taux_voies_march_combine') > 50.0 && ctx.feature.get('taux_voies_march_combine') <= 70.0
      },
      {
        label: 'Bon (70 - 90)',
        fn: typeof exp_Tauxmarchabilit_9rule3_eval_expression === 'function'
          ? exp_Tauxmarchabilit_9rule3_eval_expression
          : (ctx) => ctx.feature.get('taux_voies_march_combine') > 70.0 && ctx.feature.get('taux_voies_march_combine') <= 90.0
      },
      {
        label: 'Optimal (90 - 100)',
        fn: typeof exp_Tauxmarchabilit_9rule4_eval_expression === 'function'
          ? exp_Tauxmarchabilit_9rule4_eval_expression
          : (ctx) => ctx.feature.get('taux_voies_march_combine') > 90.0
      },
      {
        label: 'Aucune donnée',
        fn: typeof exp_Tauxmarchabilit_9rule5_eval_expression === 'function'
          ? exp_Tauxmarchabilit_9rule5_eval_expression
          : (ctx) => ctx.feature.get('taux_voies_march_combine') === null || ctx.feature.get('taux_voies_march_combine') === undefined
      }
    ];

    function renderTauxmarchabilit9(features, contextTitle, resultsEl) {
      const nb = features.length;
      const totalLogements = computeSum(features, 'somme_logements');
      const densiteMoyenne = nb > 0 ? totalLogements / nb : 0;
      const marchabiliteMoyenne = computeAverage(features, 'taux_voies_march_combine');
      const distHtml = renderRuleBreakdown(features, MARCHABILITE_RULES);

      resultsEl.innerHTML = `
        ${formatHexHeader('Taux de marchabilité', nb, contextTitle)}
        <div><b>Nombre de logements :</b> ${formatNum(totalLogements)}</div>
        <div><b>Densité moyenne :</b> ${formatNum(densiteMoyenne)}</div>
        <div><b>Taux de marchabilité moyen :</b> ${formatNum(marchabiliteMoyenne)}</div>
        <div style="margin-top:6px;"><b>Répartition (Taux de marchabilité) :</b><ul style="margin:4px 0 0 16px;padding:0;">${distHtml}</ul></div>
      `;
    }

    // 4. Scoredestinations_8
    const DESTINATION_RULES = [
      {
        label: 'Faible (0-55)',
        fn: typeof exp_Scoredestinations_8rule0_eval_expression === 'function'
          ? exp_Scoredestinations_8rule0_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && Number(ctx.feature.get('DES_score')) <= 55
      },
      {
        label: 'Moyen (55-80)',
        fn: typeof exp_Scoredestinations_8rule1_eval_expression === 'function'
          ? exp_Scoredestinations_8rule1_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && Number(ctx.feature.get('DES_score')) > 55 && Number(ctx.feature.get('DES_score')) <= 80
      },
      {
        label: 'Élevé (81-100)',
        fn: typeof exp_Scoredestinations_8rule2_eval_expression === 'function'
          ? exp_Scoredestinations_8rule2_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && Number(ctx.feature.get('DES_score')) > 80 && Number(ctx.feature.get('DES_score')) < 100
      },
      {
        label: 'Optimal (100)',
        fn: typeof exp_Scoredestinations_8rule3_eval_expression === 'function'
          ? exp_Scoredestinations_8rule3_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && Number(ctx.feature.get('DES_score')) === 100
      },
      {
        label: 'Sans logement',
        fn: typeof exp_Scoredestinations_8rule4_eval_expression === 'function'
          ? exp_Scoredestinations_8rule4_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') == 0 || ctx.feature.get('somme_logements') === null
      }
    ];

    function renderScoredestinations8(features, contextTitle, resultsEl) {
      const nb = features.length;
      const totalLogements = computeSum(features, 'somme_logements');
      const densiteMoyenne = nb > 0 ? totalLogements / nb : 0;
      const scoreMoyen = computeAverage(features, 'DES_score');
      const distHtml = renderRuleBreakdown(features, DESTINATION_RULES);

      resultsEl.innerHTML = `
        ${formatHexHeader('Score destination', nb, contextTitle)}
        <div><b>Nombre de logements :</b> ${formatNum(totalLogements)}</div>
        <div><b>Densité moyenne :</b> ${formatNum(densiteMoyenne)}</div>
        <div><b>Score destination moyen :</b> ${formatNum(scoreMoyen)}</div>
        <div style="margin-top:6px;"><b>Répartition (Score destination) :</b><ul style="margin:4px 0 0 16px;padding:0;">${distHtml}</ul></div>
      `;
    }

    // 5. Tauxdemnageslocataires_7
    const LOCATAIRES_RULES = [
      {
        label: 'Aucun logement',
        fn: typeof exp_Tauxdemnageslocataires_7rule0_eval_expression === 'function'
          ? exp_Tauxdemnageslocataires_7rule0_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') == 0 || ctx.feature.get('somme_logements') === null
      },
      {
        label: '0 - 10',
        fn: typeof exp_Tauxdemnageslocataires_7rule1_eval_expression === 'function'
          ? exp_Tauxdemnageslocataires_7rule1_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && ctx.feature.get('tx_locataire') < 10
      },
      {
        label: '10 - 20',
        fn: typeof exp_Tauxdemnageslocataires_7rule2_eval_expression === 'function'
          ? exp_Tauxdemnageslocataires_7rule2_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && ctx.feature.get('tx_locataire') >= 10 && ctx.feature.get('tx_locataire') < 20
      },
      {
        label: '20 - 30',
        fn: typeof exp_Tauxdemnageslocataires_7rule3_eval_expression === 'function'
          ? exp_Tauxdemnageslocataires_7rule3_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && ctx.feature.get('tx_locataire') >= 20 && ctx.feature.get('tx_locataire') < 30
      },
      {
        label: '30 - 40',
        fn: typeof exp_Tauxdemnageslocataires_7rule4_eval_expression === 'function'
          ? exp_Tauxdemnageslocataires_7rule4_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && ctx.feature.get('tx_locataire') >= 30 && ctx.feature.get('tx_locataire') < 40
      },
      {
        label: '40-50',
        fn: typeof exp_Tauxdemnageslocataires_7rule5_eval_expression === 'function'
          ? exp_Tauxdemnageslocataires_7rule5_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && ctx.feature.get('tx_locataire') >= 40 && ctx.feature.get('tx_locataire') < 50
      },
      {
        label: '50 - 100',
        fn: typeof exp_Tauxdemnageslocataires_7rule6_eval_expression === 'function'
          ? exp_Tauxdemnageslocataires_7rule6_eval_expression
          : (ctx) => ctx.feature.get('somme_logements') >= 1 && ctx.feature.get('tx_locataire') >= 50
      }
    ];

    function renderTauxdemnageslocataires7(features, contextTitle, resultsEl) {
      const nb = features.length;
      const totalLogements = computeSum(features, 'somme_logements');
      const densiteMoyenne = nb > 0 ? totalLogements / nb : 0;
      const tauxLocatairesMoyen = computeAverage(features, 'tx_locataire');
      const distHtml = renderRuleBreakdown(features, LOCATAIRES_RULES);

      resultsEl.innerHTML = `
        ${formatHexHeader('Taux de ménages locataires', nb, contextTitle)}
        <div><b>Nombre de logements :</b> ${formatNum(totalLogements)}</div>
        <div><b>Densité moyenne :</b> ${formatNum(densiteMoyenne)}</div>
        <div><b>Taux de ménages locataires moyen :</b> ${formatNum(tauxLocatairesMoyen)}</div>
        <div style="margin-top:6px;"><b>Répartition (Taux de ménages locataires) :</b><ul style="margin:4px 0 0 16px;padding:0;">${distHtml}</ul></div>
      `;
    }

    // 6. Diversitrsidentielle_6
    function renderDiversitrsidentielle6(features, contextTitle, resultsEl) {
      const nb = features.length;
      const totalLogements = computeSum(features, 'somme_logements');
      const densiteMoyenne = nb > 0 ? totalLogements / nb : 0;
      const moy01 = computeAverage(features, 'tx_0_1_chmbr');
      const moy2 = computeAverage(features, 'tx_2_chmbr');
      const moy3p = computeAverage(features, 'tx_3p_chmbr');

      resultsEl.innerHTML = `
        ${formatHexHeader('Diversité résidentielle', nb, contextTitle)}
        <div><b>Nombre de logements :</b> ${formatNum(totalLogements)}</div>
        <div><b>Densité moyenne :</b> ${formatNum(densiteMoyenne)}</div>
        <div><b>Taux moyen 0-1 ch. :</b> ${formatNum(moy01)}</div>
        <div><b>Taux moyen 2 ch. :</b> ${formatNum(moy2)}</div>
        <div><b>Taux moyen 3+ ch. :</b> ${formatNum(moy3p)}</div>
      `;
    }

    // 7. Partdesuperficieenlotdechaleur_5
    const ILOT_CHALEUR_RULES = [
      { label: '0 - 30 %', fn: (ctx) => Number(ctx.feature.get('icu_mean_100')) <= 30.0 },
      { label: '30 - 50 %', fn: (ctx) => Number(ctx.feature.get('icu_mean_100')) > 30.0 && Number(ctx.feature.get('icu_mean_100')) <= 50.0 },
      { label: '50 - 70 %', fn: (ctx) => Number(ctx.feature.get('icu_mean_100')) > 50.0 && Number(ctx.feature.get('icu_mean_100')) <= 70.0 },
      { label: '70 - 100 %', fn: (ctx) => Number(ctx.feature.get('icu_mean_100')) > 70.0 }
    ];

    function renderPartdesuperficieenlotdechaleur5(features, contextTitle, resultsEl) {
      const nb = features.length;
      const totalLogements = computeSum(features, 'somme_logements');
      const densiteMoyenne = nb > 0 ? totalLogements / nb : 0;
      const ilotMoyen = computeAverage(features, 'icu_mean_100');
      const distHtml = renderRuleBreakdown(features, ILOT_CHALEUR_RULES);

      resultsEl.innerHTML = `
        ${formatHexHeader('Part de superficie en îlot de chaleur', nb, contextTitle)}
        <div><b>Nombre de logements :</b> ${formatNum(totalLogements)}</div>
        <div><b>Densité moyenne :</b> ${formatNum(densiteMoyenne)}</div>
        <div><b>Part de superficie en îlot de chaleur moyenne :</b> ${formatNum(ilotMoyen)}</div>
        <div style="margin-top:6px;"><b>Répartition (Part de superficie en îlot de chaleur moyenne) :</b><ul style="margin:4px 0 0 16px;padding:0;">${distHtml}</ul></div>
      `;
    }

    // 8. Superficieduplusgrandparcfrais400m_4
    const PARC_FRAIS_RULES = [
      {
        label: 'aucun parc à 400m',
        fn: typeof exp_Superficieduplusgrandparcfrais400m_4rule0_eval_expression === 'function'
          ? exp_Superficieduplusgrandparcfrais400m_4rule0_eval_expression
          : (ctx) => ctx.feature.get('surface_IFU') === null
      },
      {
        label: 'moins de 250 m2',
        fn: typeof exp_Superficieduplusgrandparcfrais400m_4rule1_eval_expression === 'function'
          ? exp_Superficieduplusgrandparcfrais400m_4rule1_eval_expression
          : (ctx) => ctx.feature.get('surface_IFU') !== null && Number(ctx.feature.get('surface_IFU')) <= 250
      },
      {
        label: '250 - 500 m2',
        fn: typeof exp_Superficieduplusgrandparcfrais400m_4rule2_eval_expression === 'function'
          ? exp_Superficieduplusgrandparcfrais400m_4rule2_eval_expression
          : (ctx) => Number(ctx.feature.get('surface_IFU')) > 250 && Number(ctx.feature.get('surface_IFU')) <= 500
      },
      {
        label: '500 - 1500 m2',
        fn: typeof exp_Superficieduplusgrandparcfrais400m_4rule3_eval_expression === 'function'
          ? exp_Superficieduplusgrandparcfrais400m_4rule3_eval_expression
          : (ctx) => Number(ctx.feature.get('surface_IFU')) > 500 && Number(ctx.feature.get('surface_IFU')) <= 1500
      },
      {
        label: 'plus de 1500 m2',
        fn: typeof exp_Superficieduplusgrandparcfrais400m_4rule4_eval_expression === 'function'
          ? exp_Superficieduplusgrandparcfrais400m_4rule4_eval_expression
          : (ctx) => Number(ctx.feature.get('surface_IFU')) > 1500
      }
    ];

    function renderSuperficieduplusgrandparcfrais400m4(features, contextTitle, resultsEl) {
      const nb = features.length;
      const totalLogements = computeSum(features, 'somme_logements');
      const densiteMoyenne = nb > 0 ? totalLogements / nb : 0;
      const superficieMoyenne = computeAverage(features, 'surface_IFU');
      const distHtml = renderRuleBreakdown(features, PARC_FRAIS_RULES);

      resultsEl.innerHTML = `
        ${formatHexHeader('Superficie du plus grand parc «frais» à moins de 400m', nb, contextTitle)}
        <div><b>Nombre de logements :</b> ${formatNum(totalLogements)}</div>
        <div><b>Densité moyenne :</b> ${formatNum(densiteMoyenne)}</div>
        <div><b>Superficie moyenne :</b> ${formatNum(superficieMoyenne)}</div>
        <div style="margin-top:6px;"><b>Répartition (Superficie du plus grand parc «frais» à moins de 400m) :</b><ul style="margin:4px 0 0 16px;padding:0;">${distHtml}</ul></div>
      `;
    }

    // 9 & 10. IndicededfavorisationComRTS_3 & Densitrsidentielle_2
    function renderSimpleHexSummary(viewLabel, features, contextTitle, resultsEl) {
      const nb = features.length;
      const totalLogements = computeSum(features, 'somme_logements');
      const densiteMoyenne = nb > 0 ? totalLogements / nb : 0;

      resultsEl.innerHTML = `
        ${formatHexHeader(viewLabel, nb, contextTitle)}
        <div><b>Nombre de logements :</b> ${formatNum(totalLogements)}</div>
        <div><b>Densité moyenne :</b> ${formatNum(densiteMoyenne)}</div>
      `;
    }

    function renderSelection(features, contextTitle) {
      highlightSource.clear();
      if (!features || !features.length) {
        selectedFeatures = [];
        resultsEl.innerHTML = 'Aucune entité sélectionnée.';
        return;
      }

      selectedFeatures = features;
      highlightSource.addFeatures(features);
      const activeLayer = getActiveThematicLayer();

      if (typeof lyr_Profilsparent_11 !== 'undefined' && activeLayer === lyr_Profilsparent_11) {
        renderProfilsparent11(features, contextTitle, resultsEl);
        return;
      }
      if (typeof lyr_Profilsdtaills_10 !== 'undefined' && activeLayer === lyr_Profilsdtaills_10) {
        renderProfilsdtaills10(features, contextTitle, resultsEl);
        return;
      }
      if (typeof lyr_Tauxmarchabilit_9 !== 'undefined' && activeLayer === lyr_Tauxmarchabilit_9) {
        renderTauxmarchabilit9(features, contextTitle, resultsEl);
        return;
      }
      if (typeof lyr_Scoredestinations_8 !== 'undefined' && activeLayer === lyr_Scoredestinations_8) {
        renderScoredestinations8(features, contextTitle, resultsEl);
        return;
      }
      if (typeof lyr_Tauxdemnageslocataires_7 !== 'undefined' && activeLayer === lyr_Tauxdemnageslocataires_7) {
        renderTauxdemnageslocataires7(features, contextTitle, resultsEl);
        return;
      }
      if (typeof lyr_Diversitrsidentielle_6 !== 'undefined' && activeLayer === lyr_Diversitrsidentielle_6) {
        renderDiversitrsidentielle6(features, contextTitle, resultsEl);
        return;
      }
      if (typeof lyr_Partdesuperficieenlotdechaleur_5 !== 'undefined' && activeLayer === lyr_Partdesuperficieenlotdechaleur_5) {
        renderPartdesuperficieenlotdechaleur5(features, contextTitle, resultsEl);
        return;
      }
      if (typeof lyr_Superficieduplusgrandparcfrais400m_4 !== 'undefined' && activeLayer === lyr_Superficieduplusgrandparcfrais400m_4) {
        renderSuperficieduplusgrandparcfrais400m4(features, contextTitle, resultsEl);
        return;
      }
      if (typeof lyr_IndicededfavorisationComRTS_3 !== 'undefined' && activeLayer === lyr_IndicededfavorisationComRTS_3) {
        renderSimpleHexSummary('Indice de défavorisation (ComRTS)', features, contextTitle, resultsEl);
        return;
      }
      if (typeof lyr_Densitrsidentielle_2 !== 'undefined' && activeLayer === lyr_Densitrsidentielle_2) {
        renderSimpleHexSummary('Densité résidentielle', features, contextTitle, resultsEl);
        return;
      }

      renderSimpleHexSummary('Profils «parent»', features, contextTitle, resultsEl);
    }

    function toggleFeatureSelection(feature) {
      const idx = selectedFeatures.indexOf(feature);
      const next = [...selectedFeatures];
      if (idx >= 0) {
        next.splice(idx, 1);
      } else {
        next.push(feature);
      }
      renderSelection(next);
    }

    function selectByPerimeterName(nommuncompValue) {
      perimHighlightSource.clear();
      if (!hasPerimLayer || !nommuncompValue) {
        renderSelection([]);
        return;
      }

      const perimFeatures = jsonSource_Primtresdurbanisation_13
        .getFeatures()
        .filter((f) => String(f.get('nommuncomp') ?? '') === nommuncompValue);

      if (!perimFeatures.length) {
        renderSelection([]);
        return;
      }

      perimHighlightSource.addFeatures(perimFeatures);

      const matchedHexSet = new Set();
      perimFeatures.forEach((pf) => {
        const pGeom = pf.getGeometry();
        if (!pGeom) return;
        const pExtent = pGeom.getExtent();
        const candidates = jsonSource_Profilsparent_11.getFeaturesInExtent(pExtent);
        candidates.forEach((hf) => {
          const hGeom = hf.getGeometry();
          if (!hGeom) return;
          if (pGeom.intersectsExtent(hGeom.getExtent())) {
            const center = ol.extent.getCenter(hGeom.getExtent());
            if (pGeom.intersectsCoordinate(center) || pGeom.intersectsExtent(hGeom.getExtent())) {
              matchedHexSet.add(hf);
            }
          }
        });
      });

      const matchedHexes = Array.from(matchedHexSet);
      renderSelection(matchedHexes, `Périmètre : ${nommuncompValue}`);

      const combinedExtent = perimHighlightSource.getExtent();
      if (combinedExtent && !ol.extent.isEmpty(combinedExtent)) {
        olMap.getView().fit(combinedExtent, { padding: [30, 30, 30, 30], maxZoom: 15, duration: 300 });
      }
    }

    if (hasPerimLayer && perimSelect) {
      const names = Array.from(
        new Set(
          jsonSource_Primtresdurbanisation_13
            .getFeatures()
            .map((f) => f.get('nommuncomp'))
            .filter((v) => v !== null && v !== undefined && String(v).trim() !== '')
            .map((v) => String(v))
        )
      ).sort((a, b) => a.localeCompare(b, 'fr'));

      names.forEach((name) => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = name;
        perimSelect.appendChild(opt);
      });

      perimSelect.addEventListener('change', (e) => {
        selectByPerimeterName(e.target.value);
      });
    }

    function setMode(mode) {
      currentMode = mode;
      btnClick.style.fontWeight = mode === 'click' ? 'bold' : 'normal';
      btnPoly.style.fontWeight = mode === 'poly' ? 'bold' : 'normal';

      if (drawInteraction) {
        olMap.removeInteraction(drawInteraction);
        drawInteraction = null;
      }

      if (mode === 'poly') {
        drawInteraction = new ol.interaction.Draw({
          source: new ol.source.Vector(),
          type: 'Polygon'
        });
        drawInteraction.on('drawend', function (evt) {
          const polyGeom = evt.feature.getGeometry();
          const extent = polyGeom.getExtent();
          const candidates = jsonSource_Profilsparent_11.getFeaturesInExtent(extent);
          const intersected = candidates.filter((f) => {
            const g = f.getGeometry();
            return g && polyGeom.intersectsExtent(g.getExtent());
          });

          const next = [...selectedFeatures];
          intersected.forEach((f) => {
            if (!next.includes(f)) {
              next.push(f);
            }
          });
          renderSelection(next);
        });
        olMap.addInteraction(drawInteraction);
      }
    }

    olMap.on('singleclick', function (evt) {
      if (currentMode !== 'click') return;
      const hit = olMap.forEachFeatureAtPixel(evt.pixel, function (feature, layer) {
        if (
          layer &&
          layer !== highlightLayer &&
          layer !== perimHighlightLayer &&
          !excludedSelectionLayers.has(layer) &&
          jsonSource_Profilsparent_11.hasFeature(feature)
        ) {
          return feature;
        }
        return null;
      });
      if (hit) {
        toggleFeatureSelection(hit);
      }
    });

    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape' || evt.key === 'Esc') {
        if (currentMode === 'poly' && drawInteraction) {
          drawInteraction.abortDrawing();
        }
      }
    });

    btnClick.addEventListener('click', () => setMode('click'));
    btnPoly.addEventListener('click', () => setMode('poly'));
    btnClear.addEventListener('click', () => {
      perimHighlightSource.clear();
      if (perimSelect) perimSelect.value = '';
      renderSelection([]);
    });

    setMode('click');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSelectionTool);
  } else {
    initSelectionTool();
  }
})();
