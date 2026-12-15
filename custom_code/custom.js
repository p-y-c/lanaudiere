/* qgis2web custom JavaScript. Loaded after the generated map scripts. */(function () {
  if (typeof jsonSource_Profilsparent_7 === 'undefined') {
    console.warn('Source de référence jsonSource_Profilsparent_7 introuvable.');
    return;
  }

  const sharedHexSource = jsonSource_Profilsparent_7;

  const secondaryHexLayers = [
    typeof lyr_Diversitrsidentielle_2 !== 'undefined' ? lyr_Diversitrsidentielle_2 : null,
    typeof lyr_Tauxdemnageslocataires_3 !== 'undefined' ? lyr_Tauxdemnageslocataires_3 : null,
    typeof lyr_Scoredestinations_4 !== 'undefined' ? lyr_Scoredestinations_4 : null,
    typeof lyr_Tauxmarchabilit_5 !== 'undefined' ? lyr_Tauxmarchabilit_5 : null,
    typeof lyr_Profilsdtaills_6 !== 'undefined' ? lyr_Profilsdtaills_6 : null,
    typeof lyr_Masquesanslogements_8 !== 'undefined' ? lyr_Masquesanslogements_8 : null
  ].filter(Boolean);

  secondaryHexLayers.forEach((lyr) => {
    lyr.setSource(sharedHexSource);
  });

  // Profils d'attributs par calque (utiles pour l'étape de sélection #3)
  if (typeof lyr_Profilsparent_7 !== 'undefined') {
    lyr_Profilsparent_7.set('selectionFields', ['Profils parents', 'profils_detailles', 'somme_logements']);
  }
  if (typeof lyr_Profilsdtaills_6 !== 'undefined') {
    lyr_Profilsdtaills_6.set('selectionFields', ['profils_detailles', 'class_habitation_combine', 'class_destinations', 'class_march_combine']);
  }
  if (typeof lyr_Scoredestinations_4 !== 'undefined') {
    lyr_Scoredestinations_4.set('selectionFields', ['DES_score', 'class_destinations', 'somme_logements']);
  }
  if (typeof lyr_Tauxmarchabilit_5 !== 'undefined') {
    lyr_Tauxmarchabilit_5.set('selectionFields', ['taux_voies_march_combine', 'taux_voies_march_400m', 'taux_voies_march_800m']);
  }
  if (typeof lyr_Diversitrsidentielle_2 !== 'undefined') {
    lyr_Diversitrsidentielle_2.set('selectionFields', ['Hab_diversite_class', 'tx_0_1_chmbr', 'tx_2_chmbr', 'tx_3p_chmbr']);
  }
  if (typeof lyr_Tauxdemnageslocataires_3 !== 'undefined') {
    lyr_Tauxdemnageslocataires_3.set('selectionFields', ['tx_locataire', 'Hab_locataire_class', 'somme_logements']);
  }
  if (typeof lyr_Masquesanslogements_8 !== 'undefined') {
    lyr_Masquesanslogements_8.set('selectionFields', ['somme_logements', 'Profils parents']);
  }

  window.carrefourHex = {
    sharedHexSource,
    allHexLayers: [lyr_Profilsparent_7, ...secondaryHexLayers].filter(Boolean)
  };
})();

// SÉLECTION

(function () {
function initSelectionTool() {
  if (typeof ol === 'undefined' || typeof jsonSource_Profilsparent_7 === 'undefined') {
    return;
  }

  // Récupérer l'instance OpenLayers Map (exposée par qgis2web.js ou via les calques)
  const olMap =
    window.map ||
    (typeof lyr_Profilsparent_7 !== 'undefined' && lyr_Profilsparent_7.getMap && lyr_Profilsparent_7.getMap());

  [
    typeof lyr_Profilsdtaills_6 !== 'undefined' ? lyr_Profilsdtaills_6 : null,
    typeof lyr_Profilsparent_7 !== 'undefined' ? lyr_Profilsparent_7 : null
  ]
    .filter(Boolean)
    .forEach((lyr) => {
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

  // Calques thématiques d'hexagones (du plus haut au plus bas selon l'ordre d'affichage)
  const thematicLayers = [
    typeof lyr_Profilsparent_7 !== 'undefined' ? lyr_Profilsparent_7 : null,
    typeof lyr_Profilsdtaills_6 !== 'undefined' ? lyr_Profilsdtaills_6 : null,
    typeof lyr_Tauxmarchabilit_5 !== 'undefined' ? lyr_Tauxmarchabilit_5 : null,
    typeof lyr_Scoredestinations_4 !== 'undefined' ? lyr_Scoredestinations_4 : null,
    typeof lyr_Tauxdemnageslocataires_3 !== 'undefined' ? lyr_Tauxdemnageslocataires_3 : null,
    typeof lyr_Diversitrsidentielle_2 !== 'undefined' ? lyr_Diversitrsidentielle_2 : null,
    typeof lyr_Masquesanslogements_8 !== 'undefined' ? lyr_Masquesanslogements_8 : null
  ].filter(Boolean);

  // Configuration des indicateurs affichés selon le calque actif
  const layerConfigs = {
    [typeof lyr_Profilsparent_7 !== 'undefined' ? lyr_Profilsparent_7.ol_uid : '']: {
      label: 'Profils «parent»',
      fields: ['Profils parents', 'profils_detailles', 'somme_logements'],
      sums: ['somme_logements']
    },
    [typeof lyr_Profilsdtaills_6 !== 'undefined' ? lyr_Profilsdtaills_6.ol_uid : '']: {
      label: 'Profils détaillés',
      fields: ['profils_detailles', 'class_habitation_combine', 'class_destinations', 'class_march_combine'],
      sums: ['somme_logements']
    },
    [typeof lyr_Tauxmarchabilit_5 !== 'undefined' ? lyr_Tauxmarchabilit_5.ol_uid : '']: {
      label: 'Taux marchabilité',
      fields: ['taux_voies_march_combine', 'taux_voies_march_400m', 'taux_voies_march_800m'],
      averages: ['taux_voies_march_combine', 'taux_voies_march_400m', 'taux_voies_march_800m']
    },
    [typeof lyr_Scoredestinations_4 !== 'undefined' ? lyr_Scoredestinations_4.ol_uid : '']: {
      label: 'Score destinations',
      fields: ['DES_score', 'class_destinations', 'somme_logements'],
      averages: ['DES_score'],
      sums: ['somme_logements']
    },
    [typeof lyr_Tauxdemnageslocataires_3 !== 'undefined' ? lyr_Tauxdemnageslocataires_3.ol_uid : '']: {
      label: 'Taux de ménages locataires',
      fields: ['tx_locataire', 'Hab_locataire_class', 'somme_logements'],
      averages: ['tx_locataire'],
      sums: ['somme_logements']
    },
    [typeof lyr_Diversitrsidentielle_2 !== 'undefined' ? lyr_Diversitrsidentielle_2.ol_uid : '']: {
      label: 'Diversité résidentielle',
      fields: ['Hab_diversite_class', 'tx_0_1_chmbr', 'tx_2_chmbr', 'tx_3p_chmbr'],
      averages: ['tx_0_1_chmbr', 'tx_2_chmbr', 'tx_3p_chmbr']
    }
  };

  function getActiveThematicLayer() {
    const visibles = thematicLayers.filter((l) => l.getVisible());
    if (!visibles.length) return thematicLayers[0] || null;
    visibles.sort((a, b) => (b.getZIndex() || 0) - (a.getZIndex() || 0));
    return visibles[0];
  }

  // Couche temporaire pour mettre en surbrillance les hexagones sélectionnés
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

  // Interface flottante en bas à gauche
  const panel = document.createElement('div');
  panel.id = 'hex-selection-panel';
  panel.style.cssText =
    'position:fixed;bottom:12px;left:12px;z-index:1200;width:300px;max-height:70vh;overflow:auto;' +
    'background:#fff;border:1px solid #ccc;border-radius:6px;padding:10px;font-family:sans-serif;font-size:12px;box-shadow:0 2px 8px rgba(0,0,0,.15)';
  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong>Sélection d'hexagones</strong>
      <button id="sel-clear-btn" type="button" style="cursor:pointer;">Effacer</button>
    </div>
    <div style="display:flex;gap:6px;margin-bottom:8px;">
      <button id="sel-mode-click" type="button" style="flex:1;cursor:pointer;font-weight:bold;">Clic</button>
      <button id="sel-mode-poly" type="button" style="flex:1;cursor:pointer;">Polygone</button>
    </div>
    <div id="sel-results" style="color:#333;">Cliquez sur un hexagone ou passez en mode Polygone.</div>
  `;
  document.body.appendChild(panel);

  const resultsEl = panel.querySelector('#sel-results');
  const btnClick = panel.querySelector('#sel-mode-click');
  const btnPoly = panel.querySelector('#sel-mode-poly');
  const btnClear = panel.querySelector('#sel-clear-btn');

  let drawInteraction = null;
  let currentMode = 'click';
  let selectedFeatures = [];

  function formatNum(n) {
    return Number.isFinite(n) ? Number(n.toFixed(1)) : 'N/D';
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

  function renderSelection(features) {
    highlightSource.clear();
    if (!features || !features.length) {
      selectedFeatures = [];
      resultsEl.innerHTML = 'Aucune entité sélectionnée.';
      return;
    }

    highlightSource.addFeatures(features);
    const activeLayer = getActiveThematicLayer();
    const cfg = (activeLayer && layerConfigs[activeLayer.ol_uid]) || {
      label: activeLayer ? activeLayer.get('popuplayertitle') || 'Couche active' : 'Couche active',
      fields: ['Profils parents', 'profils_detailles', 'somme_logements'],
      sums: ['somme_logements']
    };

    if (features.length === 1) {
      const f = features[0];
      const rows = cfg.fields
        .map((field) => `<div><b>${field} :</b> ${f.get(field) ?? '<i>NULL</i>'}</div>`)
        .join('');
      resultsEl.innerHTML = `<div style="margin-bottom:6px;color:#555;">Vue active : <b>${cfg.label}</b> (1 hexagone)</div>${rows}`;
    } else {
      const sumHtml = (cfg.sums || [])
        .map((field) => `<div><b>Total ${field} :</b> ${formatNum(computeSum(features, field))}</div>`)
        .join('');
      const avgHtml = (cfg.averages || [])
        .map((field) => `<div><b>Moyenne ${field} :</b> ${formatNum(computeAverage(features, field))}</div>`)
        .join('');

      const catField = cfg.fields[0];
      const counts = {};
      features.forEach((f) => {
        const k = f.get(catField) ?? 'Sans valeur';
        counts[k] = (counts[k] || 0) + 1;
      });
      const distHtml = Object.entries(counts)
        .map(([k, c]) => `<li>${k} : <b>${c}</b></li>`)
        .join('');

      resultsEl.innerHTML = `
        <div style="margin-bottom:6px;color:#555;">Vue active : <b>${cfg.label}</b> (<b>${features.length}</b> hexagones)</div>
        ${sumHtml}
        ${avgHtml}
        <div style="margin-top:6px;"><b>Répartition (${catField}) :</b><ul style="margin:4px 0 0 16px;padding:0;">${distHtml}</ul></div>
      `;
    }
  }

  function toggleFeatureSelection(feature) {
    const idx = selectedFeatures.indexOf(feature);
    if (idx >= 0) {
      selectedFeatures.splice(idx, 1);
    } else {
      selectedFeatures.push(feature);
    }
    renderSelection(selectedFeatures);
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
        const candidates = jsonSource_Profilsparent_7.getFeaturesInExtent(extent);
        const intersected = candidates.filter((f) => {
          const g = f.getGeometry();
          return g && polyGeom.intersectsExtent(g.getExtent());
        });

        intersected.forEach((f) => {
          if (!selectedFeatures.includes(f)) {
            selectedFeatures.push(f);
          }
        });
        renderSelection(selectedFeatures);
      });
      olMap.addInteraction(drawInteraction);
    }
  }

  olMap.on('singleclick', function (evt) {
    if (currentMode !== 'click') return;
    const hit = olMap.forEachFeatureAtPixel(evt.pixel, function (feature, layer) {
      if (layer && layer !== highlightLayer && jsonSource_Profilsparent_7.hasFeature(feature)) {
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